import { useEffect, useRef } from 'react';

/**
 * Keeps aria-invalid and aria-describedby synchronized with :user-invalid
 * so screen reader users only hear errors after field interaction or submit.
 */
export function useAccessibleValidation(formRef) {
  const announcerRef = useRef(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet();
    const announced = new WeakSet();
    let announceTimer;

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el) => {
      const errorEl = document.getElementById(el.dataset.error);
      if (!errorEl || !announcerRef.current) return;
      const labelText = el.labels?.[0]?.textContent?.replace(/\*/g, '').trim() || '';
      const prefix = labelText ? `${labelText}: ` : '';
      clearTimeout(announceTimer);
      announcerRef.current.textContent = '';
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = prefix + errorEl.textContent.replace(/\s+/g, ' ').trim();
        }
      }, 450);
    };

    const syncAria = (el, announce = false) => {
      if (!el?.matches?.('input, select, textarea')) return;
      const isInvalid = el.matches(':user-invalid') || el.classList.contains('user-invalid-fallback');
      if (isInvalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

    const onBlur = (e) => syncAria(e.target, true);
    const onInput = (e) => {
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    };
    const onChange = (e) => syncAria(e.target, true);
    const onInvalid = (e) => {
      announced.add(e.target);
      syncAria(e.target);
    };
    const onReset = () => {
      setTimeout(() => {
        form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onChange, true);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onChange, true);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
    };
  }, [formRef]);

  return announcerRef;
}
