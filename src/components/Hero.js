import React from 'react';

export default function Hero({ data }) {
  if (!data) return null;
  return (
    <section className="hero">
      <h1>{data.title}</h1>
      <p>{data.subtitle}</p>
    </section>
  );
}
