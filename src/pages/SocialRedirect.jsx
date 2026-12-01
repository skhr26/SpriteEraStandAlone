import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/api';

export default function SocialRedirect() {
  const { platform } = useParams();

  useEffect(() => {
    const controller = new AbortController();
    api
      .getSocialPlatform(platform, controller.signal)
      .then((item) => {
        const targetUrl = item?.url || item?.fallbackUrl || '/';
        window.location.replace(targetUrl);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          window.location.replace('/');
        }
      });

    return () => controller.abort();
  }, [platform]);

  return (
    <div style={{ padding: '80px 20px', textAlign: 'center', minHeight: '60vh' }}>
      <p style={{ fontSize: '18px', fontWeight: 600 }}>रीडायरेक्ट किया जा रहा है...</p>
    </div>
  );
}
