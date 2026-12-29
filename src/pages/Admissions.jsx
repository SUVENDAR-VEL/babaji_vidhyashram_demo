import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, FileText, PhoneCall, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';
import { useAccessibleValidation } from '../hooks/useAccessibleValidation';
import { admissionsFaqs, admissionsSteps, feeStructure, schoolInfo } from '../data/schoolData';
import './Pages.css';

const gradeOptions = [
  'Pre-KG',
  'LKG',
  'UKG',
  'Grade I',
  'Grade II',
  'Grade III',
  'Grade IV',
  'Grade V',
  'Grade VI',
  'Grade VII',
  'Grade VIII',
  'Grade IX',
  'Grade XI (Science)',
  'Grade XI (Commerce)',
  'Grade XI (Humanities)',
];

export default function Admissions() {
  usePageTitle('Admissions');
  const formRef = useRef(null);
  const announcerRef = useAccessibleValidation(formRef);
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }

    const formData = new FormData(form);
    setSubmittedData({
      studentName: formData.get('studentName'),
      grade: formData.get('grade'),
      parentEmail: formData.get('parentEmail'),
    });
    form.reset();
  };

  return (
    <>
      <PageHero
        eyebrow="Admissions 2027–28"
        title="A transparent, welcoming pathway into our school community."
        description="Applications are open from Pre-KG through Grade IX and Grade XI. We welcome families to tour the campus and meet our faculty before enrolling."
        pageName="Admissions"
      />

      <section className="section" aria-labelledby="steps-heading">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Four Simple Steps</span>
            <h2 id="steps-heading">How the Admissions Process Works</h2>
          </header>

          <div className="card-grid">
            {admissionsSteps.map((item) => (
              <article key={item.step} className="card">
                <span className="step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="fees-heading">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Transparent Tuition</span>
            <h2 id="fees-heading">Annual Fee Schedule (2027–28)</h2>
            <p className="lead">
              Tuition is payable in three term installments. Optional GPS-tracked bus transport is
              billed separately by zone.
            </p>
          </header>

          <div className="table-wrap">
            <table className="data-table">
              <caption>Annual &amp; Term Tuition Breakdown by Academic Wing</caption>
              <thead>
                <tr>
                  <th scope="col">Academic Wing</th>
                  <th scope="col">Annual Tuition</th>
                  <th scope="col">Term Installment</th>
                  <th scope="col">Included Facilities</th>
                </tr>
              </thead>
              <tbody>
                {feeStructure.map((row) => (
                  <tr key={row.wing}>
                    <th scope="row">{row.wing}</th>
                    <td>{row.tuition}</td>
                    <td>{row.term}</td>
                    <td>{row.includes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="enquiry-form-section" aria-labelledby="enquiry-heading">
        <div className="container two-col-layout">
          <div className="form-panel">
            <span className="eyebrow">Online Application Enquiry</span>
            <h2 id="enquiry-heading">Register Your Child&apos;s Interest</h2>
            <p>
              Share your details below and our Admissions Counselor will reach out within one
              working day to schedule your campus walk.
            </p>

            <div
              ref={announcerRef}
              aria-live="polite"
              className="visually-hidden"
            />

            {submittedData && (
              <div className="form-status-banner" role="status" style={{ marginBlockEnd: '1.5rem' }}>
                <CheckCircle2 size={22} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Enquiry received for {submittedData.studentName}</strong>
                  <p style={{ margin: '0.25rem 0 0', color: 'inherit', fontSize: 'var(--text-sm)' }}>
                    Thank you! We have sent an acknowledgement for{' '}
                    <strong>{submittedData.grade}</strong> to {submittedData.parentEmail}. Our
                    counselor will contact you shortly.
                  </p>
                </div>
              </div>
            )}

            <form
              ref={formRef}
              className="form-stack"
              aria-labelledby="enquiry-heading"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="parent-name">
                    Parent / Guardian Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="parent-name"
                    name="parentName"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    data-error="parent-name-error"
                  />
                  <div id="parent-name-error" className="field-error">
                    <AlertCircle size={15} role="img" aria-label="Error" />
                    <span>Please enter the parent or guardian&apos;s full name.</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="student-name">
                    Student Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="student-name"
                    name="studentName"
                    type="text"
                    required
                    minLength={2}
                    data-error="student-name-error"
                  />
                  <div id="student-name-error" className="field-error">
                    <AlertCircle size={15} role="img" aria-label="Error" />
                    <span>Please enter the student&apos;s full name.</span>
                  </div>
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="parent-email">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <span id="parent-email-hint" className="field-hint">
                    Format: name@example.com
                  </span>
                  <input
                    id="parent-email"
                    name="parentEmail"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    aria-describedby="parent-email-hint"
                    data-error="parent-email-error"
                  />
                  <div id="parent-email-error" className="field-error">
                    <AlertCircle size={15} role="img" aria-label="Error" />
                    <span>Enter a valid email address such as name@example.com.</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="parent-phone">
                    Mobile Number <span aria-hidden="true">*</span>
                  </label>
                  <span id="parent-phone-hint" className="field-hint">
                    10-digit Indian mobile number
                  </span>
                  <input
                    id="parent-phone"
                    name="parentPhone"
                    type="tel"
                    inputMode="tel"
                    required
                    pattern="[0-9+\-\s]{10,15}"
                    autoComplete="tel"
                    aria-describedby="parent-phone-hint"
                    data-error="parent-phone-error"
                  />
                  <div id="parent-phone-error" className="field-error">
                    <AlertCircle size={15} role="img" aria-label="Error" />
                    <span>Enter a valid 10-digit phone number.</span>
                  </div>
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="grade-applying">
                    Grade Applying For <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="grade-applying"
                    name="grade"
                    required
                    defaultValue=""
                    data-error="grade-error"
                  >
                    <option value="" disabled>
                      Select grade level
                    </option>
                    {gradeOptions.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  <div id="grade-error" className="field-error">
                    <AlertCircle size={15} role="img" aria-label="Error" />
                    <span>Please select the grade you are applying for.</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="visit-preference">Preferred Tour Day</label>
                  <select id="visit-preference" name="visitPreference" defaultValue="Weekday Morning">
                    <option value="Weekday Morning">Weekday Morning (9:30 AM – 11:30 AM)</option>
                    <option value="Saturday Open House">Saturday Open House (10:00 AM)</option>
                    <option value="Virtual Consultation">Online Video Consultation</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="admissions-notes">Questions or Notes (Optional)</label>
                <textarea
                  id="admissions-notes"
                  name="notes"
                  maxLength={500}
                  placeholder="Share transport needs, sibling details, or specific questions..."
                />
              </div>

              <div>
                <button type="submit" className="btn btn-primary">
                  Submit Admissions Enquiry
                </button>
              </div>
            </form>
          </div>

          <aside className="info-sidebar">
            <div className="info-card">
              <h3>Admissions Helpdesk</h3>
              <ul className="contact-detail-list">
                <li>
                  <PhoneCall size={18} aria-hidden="true" />
                  <div>
                    <strong>Direct Line</strong>
                    <br />
                    <a href={`tel:${schoolInfo.admissionsPhone.replace(/\s+/g, '')}`}>
                      {schoolInfo.admissionsPhone}
                    </a>
                  </div>
                </li>
                <li>
                  <FileText size={18} aria-hidden="true" />
                  <div>
                    <strong>Admissions Email</strong>
                    <br />
                    <a href={`mailto:${schoolInfo.admissionsEmail}`}>
                      {schoolInfo.admissionsEmail}
                    </a>
                  </div>
                </li>
                <li>
                  <Sparkles size={18} aria-hidden="true" />
                  <div>
                    <strong>Walk-In Hours</strong>
                    <br />
                    <span>{schoolInfo.officeHours}</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="info-card" style={{ backgroundColor: 'var(--color-surface)' }}>
              <h3>Documents Checklist</h3>
              <ul className="check-list" style={{ marginBlockEnd: 0 }}>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Municipal Birth Certificate copy</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Two recent passport photographs</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Previous 2 years&apos; progress reports (Grade II+)</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Original Transfer Certificate on admission</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="faq-heading">
        <div className="container" style={{ maxInlineSize: '56rem' }}>
          <header className="section-header centered">
            <span className="eyebrow">Common Questions</span>
            <h2 id="faq-heading">Admissions Frequently Asked Questions</h2>
          </header>

          <div className="accordion">
            {admissionsFaqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <div className="accordion-body">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
