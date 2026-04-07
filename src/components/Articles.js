import React from 'react';

export default function Articles({ articles }) {
  if (!articles || !articles.length) return null;
  return (
    <section className="articles">
      <h2>Статьи</h2>
      <ul>
        {articles.map((a) => (
          <li key={a.id}>
            <h3>{a.title}</h3>
            <p>{a.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
