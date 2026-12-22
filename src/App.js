// Importing modules
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("$BACKEND_URL")
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao carregar dados");
        return res.json();
      })
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  const filteredData = data.filter((element) => {
    const term = searchTerm.toLowerCase();
    return (
      (element.title && element.title.toLowerCase().includes(term)) ||
      (element.artist && element.artist.toLowerCase().includes(term)) ||
      (element.genre && element.genre.toLowerCase().includes(term))
    );
  });

  const totalSongs = data.length;
  const uniqueArtists = new Set(data.map((item) => item.artist).filter(Boolean)).size;
  const uniqueGenres = new Set(data.map((item) => item.genre).filter(Boolean)).size;

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-brand">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </div>
          <div className="header-text">
            <h1>Spotmusic</h1>
            <p>FIAP 8ASO &middot; Central de Playlists Privada</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* Dashboard Stats */}
        <section className="stats-dashboard">
          <div className="stat-card">
            <div className="stat-value">{loading ? "..." : totalSongs}</div>
            <div className="stat-label">Total de Faixas</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{loading ? "..." : uniqueArtists}</div>
            <div className="stat-label">Artistas Únicos</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{loading ? "..." : uniqueGenres}</div>
            <div className="stat-label">Gêneros</div>
          </div>
        </section>

        {/* Search Control */}
        <section className="search-section">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              aria-label="Buscar músicas"
              placeholder="Buscar por título, artista ou gênero..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              disabled={loading || error}
            />
            {searchTerm && (
              <button className="clear-search" aria-label="Limpar busca" onClick={() => setSearchTerm("")}>
                &times;
              </button>
            )}
          </div>
        </section>

        {/* Tracks List */}
        <section className="tracks-section">
          {loading && (
            <div className="status-message">
              <div className="spinner"></div>
              <p>Carregando músicas...</p>
            </div>
          )}

          {error && (
            <div className="status-message error-message">
              <p>⚠️ Falha ao conectar ao servidor backend. Certifique-se de que a stack está ativa.</p>
            </div>
          )}

          {!loading && !error && (
            <div className="tracks-grid">
              <div className="grid-header">
                <div className="cell-id">#</div>
                <div className="cell-title">TÍTULO</div>
                <div className="cell-artist">ARTISTA</div>
                <div className="cell-genre">GÊNERO</div>
              </div>

              <div className="grid-body">
                {filteredData.length > 0 ? (
                  filteredData.map((element, index) => (
                    <div className="grid-row" key={element.song_id || index}>
                      <div className="cell-id">{element.song_id}</div>
                      <div className="cell-title">{element.title}</div>
                      <div className="cell-artist">{element.artist}</div>
                      <div className="cell-genre">
                        <span className="genre-badge">{element.genre}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-results">
                    <p>Nenhuma música encontrada para "{searchTerm}"</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <p>Orquestração Local Spotmusic &copy; 2026 &bull; FIAP Pós-Graduação 8ASO</p>
      </footer>
    </div>
  );
}

export default App;
