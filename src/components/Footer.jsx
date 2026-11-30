import React from 'react';
import { Link } from 'react-router-dom';
import { getRouteForCategory } from '../data/routeMap';
import {
  XCircleIcon,
  YouTubeCircleIcon,
  FacebookCircleIcon,
  LinkedInCircleIcon,
  WhatsAppCircleIcon,
  InstagramCircleIcon,
  GoogleNewsCircleIcon,
  AppleIcon,
  GooglePlayIcon,
} from './SocialIcons';
import { footerNavSections, footerLegalLinks } from '../data/navigation';

export default function Footer() {
  return (
    <footer className="navbharat-site-footer" data-testid="footer">
      <div className="center-container">

        {/* 1. Centered Large Navbharat Logo */}
        <div className="footer-brand-logo-wrap">
          <Link to="/" className="footer-brand-link" aria-label="Navbharat Home">
            <img src="/assets/logo.png" alt="नवभारत" className="footer-big-logo" />
          </Link>
        </div>

        {/* 2. Directory Grid: 6 Columns matching layout */}
        <div className="footer-directory-grid">

          {/* Column 1: 'फॉलो करें' with 7 Circular Social Icons & App Store Badges */}
          <div className="footer-col follow-col">
            <h4 className="footer-col-heading">फॉलो करें</h4>

            <div className="footer-social-matrix">
              <div className="social-row">
                <Link to="/social/twitter" target="_blank" rel="noopener noreferrer" title="X (Twitter)" aria-label="X (Twitter)">
                  <XCircleIcon size={26} />
                </Link>
                <Link to="/social/youtube" target="_blank" rel="noopener noreferrer" title="YouTube" aria-label="YouTube">
                  <YouTubeCircleIcon size={26} />
                </Link>
                <Link to="/social/facebook" target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Facebook">
                  <FacebookCircleIcon size={26} />
                </Link>
              </div>
              <div className="social-row">
                <Link to="/social/linkedin" target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn">
                  <LinkedInCircleIcon size={26} />
                </Link>
                <Link to="/social/whatsapp" target="_blank" rel="noopener noreferrer" title="WhatsApp" aria-label="WhatsApp">
                  <WhatsAppCircleIcon size={26} />
                </Link>
                <Link to="/social/instagram" target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram">
                  <InstagramCircleIcon size={26} />
                </Link>
              </div>
              <div className="social-row">
                <Link to="/social/googlenews" target="_blank" rel="noopener noreferrer" title="Google News" aria-label="Google News">
                  <GoogleNewsCircleIcon size={26} />
                </Link>
              </div>
            </div>

            {/* App Store & Google Play Download Buttons */}
            <div className="footer-store-buttons">
              <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer" className="store-pill-btn" aria-label="Download on the App Store">
                <AppleIcon size={18} />
                <div className="store-btn-text">
                  <span className="store-sub">Download on the</span>
                  <span className="store-name">App Store</span>
                </div>
              </a>
              <a href="https://play.google.com" target="_blank" rel="noopener noreferrer" className="store-pill-btn" aria-label="GET IT ON Google Play">
                <GooglePlayIcon size={16} />
                <div className="store-btn-text">
                  <span className="store-sub">GET IT ON</span>
                  <span className="store-name">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Columns 2 to 6: Section, States, Maharashtra, More, Group Site */}
          {footerNavSections.map((sec, idx) => (
            <div key={idx} className="footer-col">
              <h4 className="footer-col-heading">{sec.title}</h4>
              <ul className="footer-col-links">
                {sec.links.map((link, lIdx) => {
                  const targetLink = getRouteForCategory(link.name);

                  return (
                    <li key={lIdx}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link to={targetLink}>
                          {link.name}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

        </div>

        {/* 3. Bottom Legal Links */}
        <div className="footer-legal-bar">
          <ul className="footer-legal-list">
            {footerLegalLinks.map((item, idx) => (
              <React.Fragment key={idx}>
                <li><a href={item.href}>{item.name}</a></li>
                {idx < footerLegalLinks.length - 1 && <li className="legal-pipe">|</li>}
              </React.Fragment>
            ))}
          </ul>

          {/* Copyright & Powered By Credits */}
          <div className="footer-copyright-row">
            <span className="copyright-text">© Copyright Navbharat Live 2026 All rights reserved.</span>
            <span className="powered-by-text">Powered by Quintype</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
