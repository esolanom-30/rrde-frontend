import React, { useState } from "react";

export default function ResourceForm({ addResource }) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("documento");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !url) return alert("Completa todos los campos obligatorios");

    const newRes = {
      id: Date.now(),
      title,
      type,
      url,
      description,
      rating: 0,
    };
    addResource(newRes);
    setTitle("");
    setUrl("");
    setDescription("");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>➕ Agregar nuevo recurso</h2>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="documento">📄 Documento</option>
        <option value="video">🎬 Video</option>
        <option value="imagen">🖼 Imagen</option>
        <option value="enlace">🔗 Enlace</option>
      </select>
      <input
        type="url"
        placeholder="URL del recurso"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
      />
      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>
      <button type="submit">Guardar recurso</button>
    </form>
  );
}
