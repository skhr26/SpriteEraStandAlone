import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import newsApi from '../api/newsApi';

export default function SocialRedirect() {
  const { platform } = useParams();
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    if (!platform) return;

    newsApi
      .getSocialPlatform(platform)
      .then((data) => {
        if (!active) return;
        const targetUrl = data?.url || data?.fallbackUrl;
        if (targetUrl) {
          window.location.replace(targetUrl);
        } else {
          setError('सोशल मीडिया लिंक उपलब्ध नहीं है।');
        }
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || 'सोशल मीडिया पेज लोड नहीं हो सका।');
      });

    return () => {
      active = false;
    };
  }, [platform]);

  return (
    <div style={{ padding: '80px 20px', textAlign: 'center', minHeight: '60vh' }}>
      {error ? (
        <>
          <p style={{ fontSize: '18px', fontWeight: 600, color: '#dc2626', marginBottom: '16px' }}>{error}</p>
          <Link to="/" style={{ color: 'var(--primary-red)', fontWeight: 700, textDecoration: 'underline' }}>
            होम पेज पर वापस जाएं
          </Link>
        </>
      ) : (
        <p style={{ fontSize: '18px', fontWeight: 600 }}>रीडायरेक्ट किया जा रहा है...</p>
      )}
    </div>
  );
}
