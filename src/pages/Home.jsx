import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import {
  homePillars,
  homeStats,
  newsAndEvents,
  schoolInfo,
  testimonials,
} from '../data/schoolData';
import campusHero from '../assets/campus-hero.jpg';
import holisticLife from '../assets/holistic-life.jpg';
import './Pages.css';

const iconMap = {
  BookOpen,
  Cpu,
  HeartHandshake,
  Trophy,
};

export default function Home() {
  usePageTitle('Home');

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>Admissions Open 2027–28 &bull; {schoolInfo.grades}</span>
            </div>

            <h1 className="hero-title">
              Where curious minds grow with wisdom, rigour, and grace.
            </h1>

            <p className="lead">
              {schoolInfo.name} is a serene, future-ready CBSE learning community in Chennai
              dedicated to nurturing thoughtful scholars, creative makers, and compassionate
              citizens.
            </p>

            <div className="hero-actions">
              <Link to="/admissions" className="btn btn-primary">
                <span>Begin Admissions Enquiry</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/academics" className="btn btn-outline">
                Explore Academics
              </Link>
            </div>
          </div>

          <div className="hero-media">
            <figure className="hero-figure">
              <img
                src={campusHero}
                alt="Sunlit terracotta brick and sandstone campus buildings of Babaji Vidhyashram School surrounded by mature trees and green lawns"
              />
              <figcaption className="hero-caption-card">
                <div>
                  <strong>12-Acre Eco-Smart Campus</strong>
                  <span>Velachery Main Road, Chennai</span>
                </div>
                <span className="tag tag-sage">100% Solar-Assisted</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="stats-heading">
        <div className="container">
          <h2 id="stats-heading" className="visually-hidden">
            School Highlights at a Glance
          </h2>
          <div className="stats-strip">
            {homeStats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="pillars-heading">
        <div className="container">
          <header className="section-header centered">
            <span className="eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              The Vidhyashram Way
            </span>
            <h2 id="pillars-heading">Four Pillars of a Balanced Education</h2>
            <p className="lead">
              Every child learns differently. Our pedagogy harmonizes analytical depth, hands-on
              creation, physical vitality, and grounded character.
            </p>
          </header>

          <div className="card-grid">
            {homePillars.map((pillar) => {
              const Icon = iconMap[pillar.icon] || BookOpen;
              return (
                <article key={pillar.id} className="card">
                  <div className="icon-badge" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="holistic-heading">
        <div className="container split-grid">
          <div className="split-media">
            <img
              src={holisticLife}
              alt="Students practicing classical music, painting outdoors under neem trees, and running athletics on the school green field"
            />
          </div>

          <div className="split-content">
            <span className="eyebrow">Beyond Textbooks</span>
            <h2 id="holistic-heading">
              A joyful campus alive with music, athletics, and discovery
            </h2>
            <p>
              At Babaji Vidhyashram, co-curricular pursuits are never treated as afterthoughts.
              Every student engages weekly in classical &amp; contemporary arts, structured sports,
              and ecological stewardship.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Dedicated Carnatic vocal, sitar, violin, and theatre studios</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>200m athletics track, basketball, cricket nets &amp; indoor badminton</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Student-led Eco-Council, Debate Guild &amp; Neighbourhood Seva drives</span>
              </li>
            </ul>
            <Link to="/about" className="btn btn-secondary">
              <span>Discover Our Story</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-warm" aria-labelledby="events-heading">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Campus Calendar</span>
            <h2 id="events-heading">Upcoming Highlights &amp; Events</h2>
            <p className="lead">
              Stay connected with open houses, science exhibitions, and cultural gatherings on
              campus.
            </p>
          </header>

          <div className="card-grid">
            {newsAndEvents.map((item) => (
              <article key={item.title} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="tag">{item.category}</span>
                  <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Calendar size={14} aria-hidden="true" />
                    {item.date}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="voices-heading">
        <div className="container">
          <header className="section-header centered">
            <span className="eyebrow">Community Voices</span>
            <h2 id="voices-heading">Trusted by Families Across Generations</h2>
          </header>

          <div className="card-grid">
            {testimonials.map((t) => (
              <figure key={t.author} className="quote-card" style={{ margin: 0 }}>
                <blockquote className="quote-text" style={{ margin: 0 }}>
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="quote-author">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBlockStart: 0 }}>
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Experience Babaji Vidhyashram in Person</h2>
              <p>
                Walk our sunlit corridors, meet our teachers, and learn how we partner with
                families for admissions in 2027–28.
              </p>
            </div>
            <div className="cta-banner-actions">
              <Link to="/admissions" className="btn btn-primary">
                Apply for Admission
              </Link>
              <Link to="/contact" className="btn btn-outline-light">
                Schedule a Campus Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
