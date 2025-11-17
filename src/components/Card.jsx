import React from 'react';

function Card({ title, value, color = '#4f46e5' }) {
  return (
    <div style={{ ...styles.card, borderLeftColor: color }}>
      <div style={styles.title}>{title}</div>
      <div style={styles.value}>{value}</div>
    </div>
  );
}

const styles = {
  card: {
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    padding: 16,
    boxShadow: '0 10px 25px rgba(0,0,0,0.03)',
    borderLeftWidth: 6
  },
  title: { color: '#6b7280', fontSize: 14 },
  value: { color: '#111827', fontWeight: 800, fontSize: 28, marginTop: 4 }
};

export default Card;



