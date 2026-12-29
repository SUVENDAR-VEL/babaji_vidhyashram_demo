import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Eye, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';
import { leadershipTeam, milestones, schoolInfo } from '../data/schoolData';
import campusHero from '../assets/campus-hero.jpg';
import './Pages.css';

export default function About() {
  usePageTitle('About Us');

  return (
    <>
      <PageHero
        eyebrow="Our Heritage & Philosophy"
        title="Two decades of nurturing fearless learners and compassionate citizens."
        description={`Founded in ${schoolInfo.established}, Babaji Vidhyashram School combines the warmth of the traditional gurukula spirit with contemporary global pedagogy.`}
        pageName="About Us"
      />

      <section className="section" aria-labelledby="mission-heading">
        <div className="container split-grid">
          <div className="split-content">
            <span className="eyebrow">Who We Are</span>
            <h2 id="mission-heading">Education as a Quiet, Lifelong Light</h2>
            <p>
              Babaji Vidhyashram School began with a clear conviction: children flourish best in an
              atmosphere free of fear, rich in curiosity, and anchored in everyday kindness.
            </p>
            <p>
              Spread across 12 tree-lined acres in Velachery, Chennai, our campus brings together
              sunlit classrooms, open-air amphitheatres, modern science studios, and spaces for
              contemplation—creating an unhurried sanctuary for childhood and adolescence.
            </p>
            <Link to="/academics" className="btn btn-secondary">
              <span>Explore Our Curriculum</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="split-media">
            <img
              src={campusHero}
              alt="Main courtyard and arched brick facade of Babaji Vidhyashram School"
            />
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="vision-heading">
        <div className="container">
          <header className="section-header centered">
            <span className="eyebrow">Guiding Compass</span>
            <h2 id="vision-heading">Vision, Mission &amp; Core Values</h2>
          </header>

          <div className="card-grid">
            <article className="card">
              <div className="icon-badge" aria-hidden="true">
                <Eye size={22} />
              </div>
              <h3>Our Vision</h3>
              <p>
                To inspire young minds to think independently, act ethically, and contribute
                creatively to an interconnected world.
              </p>
            </article>

            <article className="card">
              <div className="icon-badge sage" aria-hidden="true">
                <Compass size={22} />
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide a joyful, inclusive CBSE learning ecosystem that balances scholarly
                rigour, scientific temper, artistic expression, and ecological responsibility.
              </p>
            </article>

            <article className="card">
              <div className="icon-badge navy" aria-hidden="true">
                <ShieldCheck size={22} />
              </div>
              <h3>Our Core Values</h3>
              <p>
                Satya (Truthfulness), Maitri (Compassion), Jigyasa (Curiosity), and Seva (Selfless
                Service) guide every classroom norm and student initiative.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="leadership-heading">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Academic Stewardship</span>
            <h2 id="leadership-heading">Leadership &amp; Mentors</h2>
            <p className="lead">
              Guided by seasoned educators who remain closely connected to classroom teaching and
              student well-being.
            </p>
          </header>

          <div className="card-grid">
            {leadershipTeam.map((leader) => (
              <article key={leader.name} className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div className="icon-badge navy" aria-hidden="true">
                    <Award size={20} />
                  </div>
                  <div>
                    <h3 style={{ marginBlockEnd: '0.15rem' }}>{leader.name}</h3>
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-terracotta)' }}>
                      {leader.role}
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-navy)', marginBlockEnd: '0.25rem' }}>
                  {leader.credentials}
                </p>
                <p>{leader.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="milestones-heading">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Journey Since {schoolInfo.established}</span>
            <h2 id="milestones-heading">Key Institutional Milestones</h2>
          </header>

          <ol className="timeline">
            {milestones.map((m) => (
              <li key={m.year} className="timeline-item">
                <p className="timeline-year">{m.year}</p>
                <h3>{m.title}</h3>
                <p>{m.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
