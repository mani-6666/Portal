import React from "react";

export default function StatCard({ title, value, subtitle, icon, featured = false, percent, percentColor = '#10B981' }) {
  const base = "stat-card";

  // Featured (left-most) card style — matches Figma exactly
  if (featured) {
    return (
      <div
        className={`${base} relative overflow-hidden`}
        style={{
          background: 'linear-gradient(135deg,#7C5CF7 0%, #60A5FA 100%)',
          color: '#FFFFFF',
          padding: '20px',
          minHeight: '160px',
          borderRadius: '20px',
          boxShadow: '0 4px 16px rgba(16,24,40,0.08)',
          border: 'none',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '14px', fontWeight: 500, opacity: 0.95, lineHeight: 1.2 }}>{title}</div>
            <div style={{ fontSize: '52px', fontWeight: 800, marginTop: '8px', lineHeight: 1, letterSpacing: '-1px' }}>{value}</div>
          </div>

          {/* top-right white icon square */}
          <div style={{ width: 48, height: 48, borderRadius: 14, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(2,6,23,0.1)', flexShrink: 0 }}>{icon}</div>
        </div>

        {/* percent pill at bottom-left */}
        {percent && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FFFFFF', color: '#0F172A', padding: '7px 12px', borderRadius: 16, boxShadow: '0 2px 12px rgba(2,6,23,0.08)', width: 'fit-content' }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: percentColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12l7-7 7 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <span style={{ color: percentColor, fontWeight: 700, fontSize: 13 }}>{percent}</span>
            <span style={{ color: '#6B7280', fontSize: 12, fontWeight: 500 }}>{subtitle}</span>
          </div>
        )}
      </div>
    );
  }

  // Plain white stat card — matches Figma exactly
  return (
    <div
      className={`${base} relative overflow-hidden`}
      style={{
        background: '#FFFFFF',
        padding: '18px',
        minHeight: '160px',
        borderRadius: '18px',
        boxShadow: '0 2px 12px rgba(16,24,40,0.06)',
        border: '1px solid #F0F1F3',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '14px', fontWeight: 500, color: '#6B7280', lineHeight: 1.2 }}>{title}</div>
          <div style={{ fontSize: '44px', fontWeight: 700, marginTop: '8px', color: '#0F172A', lineHeight: 1, letterSpacing: '-0.5px' }}>{value}</div>
        </div>

        <div style={{ width: 48, height: 48, borderRadius: 14, background: '#F0F9FF', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'none', border: 'none', flexShrink: 0 }}>{icon}</div>
      </div>

      {percent && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FFFFFF', color: '#0F172A', padding: '7px 12px', borderRadius: 16, boxShadow: '0 2px 12px rgba(2,6,23,0.08)', border: '1px solid #F0F1F3' }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: percentColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12l7-7 7 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <span style={{ color: percentColor, fontWeight: 700, fontSize: 13 }}>{percent}</span>
          </div>
          <span style={{ color: '#6B7280', fontSize: 12, fontWeight: 500 }}>{subtitle}</span>
        </div>
      )}
    </div>
  );
}
