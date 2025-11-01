import React, { useState, useEffect } from "react";
import "./App.css";
import ResourceForm from "./components/ResourceForm";
import ResourceList from "./components/ResourceList";

function App() {
  const [resources, setResources] = useState(() => {
    const saved = localStorage.getItem("resources");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("resources", JSON.stringify(resources));
  }, [resources]);

  const addResource = (res) => setResources([res, ...resources]);

  const updateRating = (id, rating) => {
    const updated = resources.map((r) =>
      r.id === id ? { ...r, rating } : r
    );
    setResources(updated);
  };

  const filtered = resources.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>🎓 Repositorio de Recursos Digitales Educativos</h1>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar recurso por título..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <ResourceForm addResource={addResource} />
      <ResourceList resources={filtered} updateRating={updateRating} />
    </div>
  );
}

export default App;