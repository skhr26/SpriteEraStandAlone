import React from 'react';
import { Link } from 'react-router-dom';
import { getRouteForCategory } from '../data/routeMap';
import { socialMediaLinks } from '../data/social';
import {
  XCircleIcon,
  YouTubeCircleIcon,
  FacebookCircleIcon,
  LinkedInCircleIcon,
  WhatsAppCircleIcon,
  InstagramCircleIcon,
  GoogleNewsCircleIcon,
  AppleIcon,
  GooglePlayIcon
} from './SocialIcons';
import { footerNavSections, footerLegalLinks } from '../data/navigation';

export default function Footer() {
  return (
    <footer className="navbharat-site-footer" data-testid="footer">
      <div className="center-container">

        {/* 0. Top Crisp Dark Divider Line */}
        <div className="footer-top-divider"></div>

        {/* 1. Centered Large Navbharat Logo */}
        <div className="footer-brand-logo-wrap">
          <Link to="/" className="footer-brand-link" aria-label="Navbharat Home">
            <img src="/assets/logo.png" alt="नवभारत" className="footer-big-logo" />
          </Link>
        </div>

        {/* 2. Directory Grid: 5 Columns (Follow Us + 4 Categories) */}
        <div className="footer-directory-grid">
          
          {/* Column 1: 'फॉलो करें' with 7 Circular Social Icons from social.js */}
          <div className="footer-col follow-col">
            <h4 className="footer-col-heading">फॉलो करें</h4>
            
            {/* 7 Social Circles mapped dynamically from social.js */}

          {/* Column 1: 'फॉलो करें' with 7 Circular Social Icons & App Store Badges */}
          <div className="footer-col follow-col">
            <h4 className="footer-col-heading">फॉलो करें</h4>

            {/* 7 Social Circles */}
            <div className="footer-social-matrix">
              <div className="social-row">
                {socialMediaLinks.slice(0, 3).map((item) => {
                  const IconComp = item.FooterIcon || item.Icon;
                  return (
                    <a 
                      key={item.id} 
                      href={item.url || item.href || item.fallbackUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      title={item.title || item.name}
                      aria-label={item.title || item.name}
                    >
                      {IconComp && <IconComp size={26} />}
                    </a>
                  );
                })}
              </div>
              <div className="social-row">
                {socialMediaLinks.slice(3, 6).map((item) => {
                  const IconComp = item.FooterIcon || item.Icon;
                  return (
                    <a 
                      key={item.id} 
                      href={item.url || item.href || item.fallbackUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      title={item.title || item.name}
                      aria-label={item.title || item.name}
                    >
                      {IconComp && <IconComp size={26} />}
                    </a>
                  );
                })}
              </div>
              <div className="social-row">
                {socialMediaLinks.slice(6, 7).map((item) => {
                  const IconComp = item.FooterIcon || item.Icon;
                  return (
                    <a 
                      key={item.id} 
                      href={item.url || item.href || item.fallbackUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      title={item.title || item.name}
                      aria-label={item.title || item.name}
                    >
                      {IconComp && <IconComp size={26} />}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* App Store & Google Play Download Buttons */}
            <div className="footer-store-buttons">
              <a href="#" className="store-pill-btn">

                <div className="store-btn-text">
                  <span className="store-sub">Download on the</span>
                  <span className="store-name">App Store</span>
                </div>
              </a>
              <a href="#" className="store-pill-btn">
                <GooglePlayIcon size={16} />
                <div className="store-btn-text">
                  <span className="store-sub">GET IT ON</span>
                  <span className="store-name">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Columns 2 to 5: Section, States, Maharashtra, More */}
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

        {/* 5. Bottom Legal Links (Without Copyright & Quintype row) */}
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
