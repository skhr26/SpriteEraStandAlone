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
} from './SocialIcons';
import newsApi from '../api/newsApi';
import { useApiQuery } from '../hooks/useApiQuery';

export default function Footer() {
  const { data: navData } = useApiQuery(newsApi.getNavigation, []);
  const footerNavSections = navData?.footerNavSections || [];
  const footerLegalLinks = navData?.footerLegalLinks || [];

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
        </div>

      </div>
    </footer>
  );
}
