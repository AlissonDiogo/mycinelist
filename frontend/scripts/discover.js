document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search-input");
  const searchButton = document.getElementById("search-button");
  const searchResults = document.getElementById("search-results");
  const loading = document.getElementById("loading");
  const errorMessage = document.getElementById("error-message");

  const searchMovies = async () => {
    const query = searchInput.value.trim();
    if (!query) return;

    // Show loading
    loading.classList.remove("hidden");
    errorMessage.classList.add("hidden");
    searchResults.innerHTML = "";

    try {
      const response = await fetch(`http://localhost:3000/api/movies/search?q=${encodeURIComponent(query)}`);
      
      if (!response.ok) {
        throw new Error("Erro ao buscar filmes da API.");
      }
      
      const movies = await response.json();
      
      loading.classList.add("hidden");
      
      if (movies.length === 0) {
        errorMessage.textContent = "Nenhum filme encontrado.";
        errorMessage.classList.remove("hidden");
        return;
      }
      
      renderMovies(movies);
    } catch (error) {
      console.error(error);
      loading.classList.add("hidden");
      errorMessage.textContent = "Falha ao conectar com o servidor. Verifique se o backend está rodando.";
      errorMessage.classList.remove("hidden");
    }
  };

  searchButton.addEventListener("click", searchMovies);
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      searchMovies();
    }
  });

  const renderMovies = (movies) => {
    searchResults.innerHTML = "";
    
    // Obter lista atual para verificar quais já foram adicionados
    const minhaLista = JSON.parse(localStorage.getItem("minhaLista")) || [];
    const savedIds = minhaLista.map(m => m.id);

    movies.forEach(movie => {
      const isAdded = savedIds.includes(movie.id);
      
      const li = document.createElement("li");
      
      const imageWrapper = document.createElement("div");
      imageWrapper.className = "image-wrapper";
      
      // Default image if null
      const imageUrl = movie.image || "https://via.placeholder.com/300x400?text=Sem+Imagem";
      
      const img = document.createElement("img");
      img.src = imageUrl;
      img.alt = `Poster do filme ${movie.title}`;
      img.width = 300;
      img.height = 400;
      
      const overlay = document.createElement("div");
      overlay.className = "overlay";
      
      const contentOverlay = document.createElement("div");
      contentOverlay.className = "content-overlay";
      
      const title = document.createElement("h3");
      title.textContent = movie.title;
      
      const info = document.createElement("p");
      info.textContent = movie.rating ? `Nota: ${movie.rating}` : "Sem nota";
      
      contentOverlay.appendChild(title);
      contentOverlay.appendChild(info);
      
      const btnAdd = document.createElement("button");
      btnAdd.className = `btn-add-movie ${isAdded ? 'added' : ''}`;
      btnAdd.title = isAdded ? "Já adicionado" : "Adicionar à lista";
      btnAdd.innerHTML = `<span class="material-symbols-outlined">${isAdded ? 'check' : 'add'}</span>`;
      
      btnAdd.addEventListener("click", () => {
        if (!btnAdd.classList.contains("added")) {
          adicionarFilme(movie);
          btnAdd.classList.add("added");
          btnAdd.title = "Já adicionado";
          btnAdd.innerHTML = `<span class="material-symbols-outlined">check</span>`;
        }
      });
      
      imageWrapper.appendChild(img);
      imageWrapper.appendChild(overlay);
      imageWrapper.appendChild(contentOverlay);
      imageWrapper.appendChild(btnAdd);
      
      li.appendChild(imageWrapper);
      searchResults.appendChild(li);
    });
  };

  const adicionarFilme = (movie) => {
    const minhaLista = JSON.parse(localStorage.getItem("minhaLista")) || [];
    
    // Verifica se já não existe (prevenção extra)
    if (!minhaLista.some(m => m.id === movie.id)) {
      minhaLista.push(movie);
      localStorage.setItem("minhaLista", JSON.stringify(minhaLista));
    }
  };
});
