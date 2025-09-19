import React from 'react';

const Card = ({ title, value }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '20px',
      margin: '10px',
      textAlign: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h3>{title}</h3>
      <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#007bff' }}>{value}</p>
    </div>
  );
};

export default Card;