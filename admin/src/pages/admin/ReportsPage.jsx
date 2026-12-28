import React from 'react';

const boxStyle = {
  border: '2px dashed #999',
  padding: '16px',
  background: '#fafafa',
  marginBottom: '12px',
};

export default function ReportsPage() {
  return (
    <section>
      <h2 style={{ marginTop: 0 }}>Reports &amp; Analytics</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '12px' }}>
        <div style={boxStyle}>Gross sales chart</div>
        <div style={boxStyle}>Order count</div>
        <div style={boxStyle}>Top items</div>
      </div>
      <div style={boxStyle}>
        <p style={{ margin: 0 }}>
          Sales reports and CSV/PDF exports will appear here.
        </p>
      </div>
    </section>
  );
}
