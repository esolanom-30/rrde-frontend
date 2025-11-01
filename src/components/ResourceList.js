import React from "react";

export default function ResourceList({ resources, updateRating }) {
  if (!resources.length) {
    return <p className="empty">📂 No hay recursos disponibles</p>;
  }

  return (
    <div className="list-container">
      {resources.map((res) => (
        <div className="card" key={res.id}>
          <h3>{res.title}</h3>
          <p>
            <strong>Tipo:</strong> {res.type}
          </p>
          <p>{res.description}</p>
          <a href={res.url} target="_blank" rel="noreferrer">
            🌐 Abrir recurso
          </a>
          <div>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`star ${res.rating >= star ? "active" : ""}`}
                onClick={() => updateRating(res.id, star)}
              >
                ★
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
