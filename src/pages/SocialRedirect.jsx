import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getSocialUrl } from '../data/social';

export default function SocialRedirect() {
  const { platform } = useParams();

  useEffect(() => {
    const targetUrl = getSocialUrl(platform);
    window.location.replace(targetUrl);
  }, [platform]);

  return (
    <div style={{ padding: '80px 20px', textAlign: 'center', minHeight: '60vh' }}>
      <p style={{ fontSize: '18px', fontWeight: 600 }}>रीडायरेक्ट किया जा रहा है...</p>
    </div>
  );
}
