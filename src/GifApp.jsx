import { useState, useEffect } from "react";

function GifApp() {
  const [gifs, setGifs] = useState([]);
  const [search, setSearch] = useState("");

  const API_KEY = "5ySGARbJdiIF8ogav4zv0FF6Z9FiGZkk"; 

  const fetchGifs = async (query) => {
    try {
      const res = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${query}&limit=10`
      );
      const data = await res.json();
      setGifs(data.data);
      console.log(data.data);
    } catch (error) {
      console.error("Error al cargar GIFs:", error);
    }
  };

  // 🔹 Obtener un GIF aleatorio
  const fetchRandomGif = async () => {
    try {
      const res = await fetch(
        `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
      );
      const data = await res.json();
      // lo envolvemos en un array para poder usar el mismo renderizado
      setGifs([data.data]);
    } catch (error) {
      console.error("Error al cargar GIF aleatorio:", error);
    }
  };

  // 🔹 Buscar automáticamente al iniciar o cambiar la búsqueda
  useEffect(() => {
    fetchGifs(search);
  }, [search]);

  // 🔹 Manejar el formulario de búsqueda
  const handleSubmit = (e) => {
    e.preventDefault();
    const inputValue = e.target.elements.searchInput.value.trim(); 
    if (inputValue) {
      setSearch(inputValue);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>🎬 Buscador de GIFs</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "10px" }}>
        <input
          type="text"
          name="searchInput"
          placeholder="Buscar GIF..."
          style={{ padding: "8px", width: "200px" }}
        />
        <button style={{ marginLeft: "5px", padding: "8px" }}>Buscar</button>
      </form>

      <button
        onClick={fetchRandomGif}
        style={{
          backgroundColor: "#00bcd4",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        🎲 GIF Aleatorio
      </button>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        {gifs.length > 0 ? (
          gifs.map((gif) => (
            <img
              key={gif.id}
              src={gif.images.fixed_height.url}
              alt={gif.title}
              style={{ margin: 10, borderRadius: "10px" }}
            />
          ))
        ) : (
          <p>No se encontraron GIFs 😢</p>
        )}
      </div>
    </div>
  );
}

export default GifApp;