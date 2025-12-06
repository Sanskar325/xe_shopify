import React from 'react';

export default function MetricsCard({title, value, icon}){
  return (
    <div style={{
      padding: '28px',
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      cursor: 'default',
      border: '2px solid transparent'
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 30px rgba(102, 126, 234, 0.2)';
      e.currentTarget.style.borderColor = '#667eea';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
      e.currentTarget.style.borderColor = 'transparent';
    }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '12px'
      }}>
        <div style={{
          fontSize: '14px',
          fontWeight: '600',
          color: '#666',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          {title}
        </div>
        {icon && (
          <div style={{fontSize: '24px', opacity: 0.8}}>
            {icon}
          </div>
        )}
      </div>
      <div style={{
        fontSize: '36px',
        fontWeight: '700',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        {value || 0}
      </div>
    </div>
  );
}
