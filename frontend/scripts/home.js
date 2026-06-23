document.addEventListener("DOMContentLoaded", () => {
  const continueWatchingList = document.getElementById("continue-watching-list");

  const loadContinueWatching = () => {
    const minhaLista = JSON.parse(localStorage.getItem("minhaLista")) || [];
    const assistindoList = minhaLista.filter(m => m.status === "assistindo");

    continueWatchingList.innerHTML = "";

    if (assistindoList.length === 0) {
      continueWatchingList.innerHTML = "<p style='color: white; width: 100%;'>Você não tem filmes em andamento no momento.</p>";
      return;
    }

    assistindoList.forEach(movie => {
      const li = document.createElement("li");

      const imageWrapper = document.createElement("div");
      imageWrapper.className = "image-wrapper";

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
      const tempoAtual = movie.tempoAtual || 0;
      
      let tempoStr = "";
      if (tempoAtual === 0) {
        tempoStr = "Não iniciado";
      } else {
        const horas = Math.floor(tempoAtual / 60);
        const minutos = tempoAtual % 60;
        if (horas > 0) {
          tempoStr = `Continuar de ${horas}h ${minutos}m`;
        } else {
          tempoStr = `Continuar de ${minutos}m`;
        }
      }
      info.textContent = tempoStr;

      contentOverlay.appendChild(title);
      contentOverlay.appendChild(info);

      const progress = Math.min((tempoAtual / 120) * 100, 100);

      const grayBar = document.createElement("div");
      grayBar.className = "gray-bar";

      const redBar = document.createElement("div");
      redBar.className = "red-bar";
      redBar.style.width = `${progress}%`;

      imageWrapper.appendChild(img);
      imageWrapper.appendChild(overlay);
      imageWrapper.appendChild(contentOverlay);
      imageWrapper.appendChild(grayBar);
      imageWrapper.appendChild(redBar);

      li.appendChild(imageWrapper);
      continueWatchingList.appendChild(li);
    });
  };

  loadContinueWatching();
});
