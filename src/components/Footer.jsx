import { Link } from 'react-router-dom';
import { GraduationCap, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';
import './Footer.css';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-emblem" aria-hidden="true">
              <GraduationCap size={22} />
            </span>
            <div>
              <p className="footer-title">{schoolInfo.name}</p>
              <p className="footer-tagline">{schoolInfo.tagline}</p>
            </div>
          </div>
          <p className="footer-desc">
            A CBSE Senior Secondary co-educational institution nurturing curiosity, ethical
            strength, and academic distinction from Pre-KG through Grade XII since {schoolInfo.established}.
          </p>
          <p className="footer-affiliation">{schoolInfo.affiliation}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <h2 className="footer-heading">Explore</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/academics">Academics</Link></li>
            <li><Link to="/admissions">Admissions</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </nav>

        <div className="footer-contact">
          <h2 className="footer-heading">Campus &amp; Office</h2>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={18} aria-hidden="true" />
              <span>{schoolInfo.address}</span>
            </li>
            <li>
              <Phone size={18} aria-hidden="true" />
              <a href={`tel:${schoolInfo.phone.replace(/\s+/g, '')}`}>{schoolInfo.phone}</a>
            </li>
            <li>
              <Mail size={18} aria-hidden="true" />
              <a href={`mailto:${schoolInfo.email}`}>{schoolInfo.email}</a>
            </li>
            <li>
              <Clock size={18} aria-hidden="true" />
              <span>{schoolInfo.officeHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {currentYear} {schoolInfo.name}. All rights reserved.</p>
          <p>Mandatory Public Disclosure &bull; Safety &amp; Child Protection Policy</p>
        </div>
      </div>
    </footer>
  );
}
