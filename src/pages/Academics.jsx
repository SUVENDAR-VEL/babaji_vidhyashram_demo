import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookMarked, CheckCircle2, FlaskConical, Globe2, Library } from 'lucide-react';
import PageHero from '../components/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';
import { academicStages, campusFacilities } from '../data/schoolData';
import academicsLab from '../assets/academics-lab.jpg';
import './Pages.css';

export default function Academics() {
  usePageTitle('Academics');
  const [selectedStageId, setSelectedStageId] = useState(academicStages[0].id);

  const activeStage =
    academicStages.find((stage) => stage.id === selectedStageId) || academicStages[0];

  return (
    <>
      <PageHero
        eyebrow="CBSE Curriculum & NEP 2020"
        title="An inquiry-led academic journey from Pre-KG to Grade XII."
        description="Structured around the 5+3+3+4 developmental framework, our curriculum builds deep conceptual fluency, bilingual confidence, and real-world problem solving."
        pageName="Academics"
      />

      <section className="section" aria-labelledby="pedagogy-heading">
        <div className="container split-grid reverse">
          <div className="split-media">
            <img
              src={academicsLab}
              alt="Students collaborating with a teacher around a science microscope and robotics kit in the sunlit learning commons"
            />
          </div>

          <div className="split-content">
            <span className="eyebrow">Pedagogy in Action</span>
            <h2 id="pedagogy-heading">Learning by Questioning, Building, and Reflecting</h2>
            <p>
              Rather than racing through syllabi, our faculty design interdisciplinary units that
              connect mathematics, natural sciences, humanities, and ethical reasoning to real
              community challenges.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Continuous formative portfolios alongside CBSE competency assessments</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Small 28-student sections ensuring personalized mentor attention</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Dedicated learning enrichment &amp; remedial support wing</span>
              </li>
            </ul>
            <Link to="/admissions" className="btn btn-primary">
              <span>Enquire About Grade Placement</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="stages-heading">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Developmental Wings</span>
            <h2 id="stages-heading">Explore Our Four Academic Stages</h2>
            <p className="lead">
              Select a stage below to view grade bands, learning focus, and core subject offerings.
            </p>
          </header>

          <div className="stage-tabs" role="group" aria-label="Academic stages">
            {academicStages.map((stage) => (
              <button
                key={stage.id}
                type="button"
                className="stage-tab"
                aria-pressed={stage.id === activeStage.id}
                onClick={() => setSelectedStageId(stage.id)}
              >
                {stage.stage}
              </button>
            ))}
          </div>

          <article className="stage-panel" aria-live="polite">
            <div className="stage-meta">
              <span className="tag">{activeStage.grades}</span>
              <span className="tag tag-sage">{activeStage.ages}</span>
            </div>
            <h3>{activeStage.stage}</h3>
            <p className="lead" style={{ marginBlockEnd: '1.5rem' }}>
              {activeStage.focus}
            </p>

            <h4 style={{ fontSize: '1rem', marginBlockEnd: '0.85rem' }}>
              Key Learning Domains &amp; Streams
            </h4>
            <ul className="check-list" style={{ marginBlockEnd: 0 }}>
              {activeStage.subjects.map((subject) => (
                <li key={subject}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{subject}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="facilities-heading">
        <div className="container">
          <header className="section-header centered">
            <span className="eyebrow">Learning Environments</span>
            <h2 id="facilities-heading">Specialized Studios &amp; Campus Facilities</h2>
          </header>

          <div className="card-grid">
            {campusFacilities.map((facility, idx) => {
              const icons = [FlaskConical, Library, BookMarked, Globe2];
              const Icon = icons[idx % icons.length];
              return (
                <article key={facility.name} className="card">
                  <div className="icon-badge navy" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3>{facility.name}</h3>
                  <p>{facility.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
