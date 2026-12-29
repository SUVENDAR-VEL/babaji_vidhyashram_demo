import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone, Bus } from 'lucide-react';
import PageHero from '../components/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';
import { useAccessibleValidation } from '../hooks/useAccessibleValidation';
import { schoolInfo } from '../data/schoolData';
import './Pages.css';

export default function Contact() {
  usePageTitle('Contact Us');
  const formRef = useRef(null);
  const announcerRef = useAccessibleValidation(formRef);
  const [sentInfo, setSentInfo] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }

    const data = new FormData(form);
    setSentInfo({
      sender: data.get('fullName'),
      department: data.get('department'),
    });
    form.reset();
  };

  return (
    <>
      <PageHero
        eyebrow="We Are Here to Help"
        title="Connect with Babaji Vidhyashram School."
        description="Reach out to our front office, admissions desk, or transport coordinator. We welcome parents, alumni, and community partners."
        pageName="Contact Us"
      />

      <section className="section" aria-labelledby="contact-form-heading">
        <div className="container two-col-layout">
          <div className="form-panel">
            <span className="eyebrow">Send a Message</span>
            <h2 id="contact-form-heading">Write to Our School Office</h2>
            <p>
              Messages are routed directly to the relevant department and answered within 24
              working hours.
            </p>

            <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

            {sentInfo && (
              <div className="form-status-banner" role="status" style={{ marginBlockEnd: '1.5rem' }}>
                <CheckCircle2 size={22} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Message sent successfully</strong>
                  <p style={{ margin: '0.25rem 0 0', color: 'inherit', fontSize: 'var(--text-sm)' }}>
                    Thank you, {sentInfo.sender}. Your inquiry has been forwarded to our{' '}
                    <strong>{sentInfo.department}</strong> team.
                  </p>
                </div>
              </div>
            )}

            <form
              ref={formRef}
              className="form-stack"
              aria-labelledby="contact-form-heading"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="contact-name">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    data-error="contact-name-error"
                  />
                  <div id="contact-name-error" className="field-error">
                    <AlertCircle size={15} role="img" aria-label="Error" />
                    <span>Please enter your full name.</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-email">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <span id="contact-email-hint" className="field-hint">
                    Format: you@example.com
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    aria-describedby="contact-email-hint"
                    data-error="contact-email-error"
                  />
                  <div id="contact-email-error" className="field-error">
                    <AlertCircle size={15} role="img" aria-label="Error" />
                    <span>Enter an email address in the format you@example.com.</span>
                  </div>
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    pattern="[0-9+\-\s]{10,15}"
                    data-error="contact-phone-error"
                  />
                  <div id="contact-phone-error" className="field-error">
                    <AlertCircle size={15} role="img" aria-label="Error" />
                    <span>Enter a valid 10-digit phone number or leave blank.</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-department">
                    Department <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-department"
                    name="department"
                    required
                    defaultValue="General Enquiries"
                    data-error="contact-dept-error"
                  >
                    <option value="General Enquiries">General Enquiries</option>
                    <option value="Admissions Office">Admissions Office</option>
                    <option value="Principal's Secretariat">Principal&apos;s Secretariat</option>
                    <option value="Transport & Logistics">Transport &amp; Logistics</option>
                    <option value="Faculty Careers">Faculty Careers</option>
                  </select>
                  <div id="contact-dept-error" className="field-error">
                    <AlertCircle size={15} role="img" aria-label="Error" />
                    <span>Please choose a department.</span>
                  </div>
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-message">
                  Message <span aria-hidden="true">*</span>
                </label>
                <span id="contact-message-hint" className="field-hint">
                  Minimum 10 characters
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={1000}
                  aria-describedby="contact-message-hint"
                  data-error="contact-message-error"
                />
                <div id="contact-message-error" className="field-error">
                  <AlertCircle size={15} role="img" aria-label="Error" />
                  <span>Please write a message of at least 10 characters.</span>
                </div>
              </div>

              <div>
                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
              </div>
            </form>
          </div>

          <aside className="info-sidebar">
            <div className="info-card">
              <h3>Campus Directory</h3>
              <ul className="contact-detail-list">
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <strong>Campus Address</strong>
                    <br />
                    <span>{schoolInfo.address}</span>
                  </div>
                </li>
                <li>
                  <Phone size={18} aria-hidden="true" />
                  <div>
                    <strong>Front Office</strong>
                    <br />
                    <a href={`tel:${schoolInfo.phone.replace(/\s+/g, '')}`}>
                      {schoolInfo.phone}
                    </a>
                  </div>
                </li>
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <strong>General Email</strong>
                    <br />
                    <a href={`mailto:${schoolInfo.email}`}>{schoolInfo.email}</a>
                  </div>
                </li>
                <li>
                  <Clock size={18} aria-hidden="true" />
                  <div>
                    <strong>Office &amp; School Hours</strong>
                    <br />
                    <span>{schoolInfo.officeHours}</span>
                    <br />
                    <span>{schoolInfo.campusHours}</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="map-embed-card">
              <div className="map-placeholder">
                <div className="icon-badge navy" aria-hidden="true">
                  <Bus size={22} />
                </div>
                <h3 style={{ marginBlockEnd: '0.25rem' }}>Directions &amp; Connectivity</h3>
                <p style={{ fontSize: 'var(--text-sm)', margin: 0 }}>
                  Located 1.2 km from Velachery MRTS Station with dedicated visitor parking and
                  22 city-wide school bus routes.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
