import React from 'react';

export function SectionStatus({ loading, error, onRetry, label = 'सामग्री' }) {
  if (loading) {
    return (
      <div
        className="center-container"
        style={{ padding: '24px 16px', color: 'var(--text-muted)', fontSize: '14px' }}
        role="status"
      >
        {label} लोड हो रहा है...
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="center-container"
        style={{
          padding: '20px 16px',
          color: '#dc2626',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
        }}
        role="alert"
      >
        <span>{label} लोड करने में त्रुटि: {error}</span>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            style={{
              padding: '4px 12px',
              borderRadius: '4px',
              background: 'var(--primary-red)',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
            }}
          >
            पुनः प्रयास करें
          </button>
        )}
      </div>
    );
  }

  return null;
}

export default SectionStatus;

