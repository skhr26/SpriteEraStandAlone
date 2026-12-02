import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Bell, X, Check } from 'lucide-react';
import newsApi from '../api/newsApi';
import { useApiQuery } from '../hooks/useApiQuery';

export default function NotificationBell() {
  const { data: notificationsData } = useApiQuery(newsApi.getNotifications, []);
  const newsHubData = Array.isArray(notificationsData) ? notificationsData : [];
  const [isOpen, setIsOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const popupRef = useRef(null);

  // Toggle popup
  const toggleOpen = () => {
    setIsOpen((prev) => !prev);
    setHasInteracted(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  // Close on outside click or Escape key
  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSubscribe = () => {
    setIsSubscribed((prev) => !prev);
    if (!isSubscribed && typeof window !== 'undefined' && 'Notification' in window && Notification.permission !== 'granted') {
      try {
        Notification.requestPermission();
      } catch {
        // Ignore errors in non-https or unsupported envs
      }
    }
  };

  return (
    <div className="floating-bell-container" ref={popupRef}>
      {/* NEW badge on bell (disappears once opened) */}
      {!hasInteracted && <span className="bell-new-tag">NEW</span>}

      {/* Floating Bell Button */}
      <button 
        className={`floating-notification-bell ${isOpen ? 'active' : ''}`}
        onClick={toggleOpen}
        aria-label="न्यूज़ हब और सूचनाएं"
        aria-expanded={isOpen}
        title="न्यूज़ हब (iZooto)"
      >
        <Bell size={20} color="#ffffff" strokeWidth={2.2} />
      </button>

      {/* News Hub Modal / Popup */}
      {isOpen && (
        <div className="newshub-popup-card" role="dialog" aria-modal="true" aria-label="News Hub">
          {/* Vibrant Blue Header */}
          <div className="newshub-header">
            <div className="newshub-header-text">
              <h3 className="newshub-title">News Hub</h3>
              <span className="newshub-subtitle">Powered by <u>iZooto</u></span>
            </div>
            <button 
              className="newshub-close-btn" 
              onClick={handleClose}
              aria-label="Close News Hub"
              title="बंद करें"
            >
              <X size={14} color="#ffffff" strokeWidth={2.6} />
            </button>
          </div>

          {/* News Items List */}
          <div className="newshub-list">
            {newsHubData.map((item) => (
              <Link 
                key={item.id} 
                to={item.url} 
                className="newshub-item"
                onClick={handleClose}
              >
                <div className="newshub-thumb-wrap">
                  <img 
                    src={item.imageUrl} 
                    alt={item.headline} 
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = '/assets/placeholder.svg'; }}
                  />
                </div>
                <div className="newshub-item-body">
                  <h4 className="newshub-item-title">{item.headline}</h4>
                  <span className="newshub-item-time">{item.time}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom Action Footer */}
          <div className="newshub-footer">
            <button 
              className={`newshub-subscribe-btn ${isSubscribed ? 'subscribed' : ''}`}
              onClick={handleSubscribe}
            >
              {isSubscribed ? (
                <>
                  <Check size={16} strokeWidth={3} />
                  <span>SUBSCRIBED</span>
                </>
              ) : (
                'SUBSCRIBE TO NOTIFICATIONS'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
