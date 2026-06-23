document.addEventListener("DOMContentLoaded", () => {
  const moviesList = document.getElementById("my-movies-list");
  const tabs = document.querySelectorAll(".tabs-container ul li");
  let currentStatus = "para-assistir";

  const modal = document.getElementById("edit-time-modal");
  const timeInput = document.getElementById("movie-time-input");
  const btnCancel = document.getElementById("btn-cancel-edit");
  const btnSave = document.getElementById("btn-save-edit");
  let currentEditId = null;

  btnCancel.addEventListener("click", () => {
    modal.classList.add("hidden");
    currentEditId = null;
  });

  btnSave.addEventListener("click", () => {
    if (currentEditId) {
      const time = parseInt(timeInput.value, 10);
      if (!isNaN(time) && time >= 0) {
        let minhaLista = JSON.parse(localStorage.getItem("minhaLista")) || [];
        const index = minhaLista.findIndex((m) => m.id === currentEditId);
        if (index !== -1) {
          minhaLista[index].tempoAtual = time;
          localStorage.setItem("minhaLista", JSON.stringify(minhaLista));
          loadMovies();
        }
      }
    }
    modal.classList.add("hidden");
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentStatus = tab.getAttribute("data-status");
      loadMovies();
    });
  });

  const loadMovies = () => {
    const minhaLista = JSON.parse(localStorage.getItem("minhaLista")) || [];

    const filteredList = minhaLista.filter(
      (m) => (m.status || "para-assistir") === currentStatus,
    );

    moviesList.innerHTML = "";

    if (filteredList.length === 0) {
      moviesList.innerHTML =
        "<p style='color: white; width: 100%; text-align: center; grid-column: 1 / -1;'>Sua lista está vazia para esta categoria.</p>";
      return;
    }

    filteredList.forEach((movie, index) => {
      const li = document.createElement("li");

      const imageWrapper = document.createElement("div");
      imageWrapper.className = "image-wrapper";

      const imageUrl =
        movie.image || "https://via.placeholder.com/300x400?text=Sem+Imagem";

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
      info.textContent = `${index + 1}º - ${movie.rating ? movie.rating : "Sem nota"}`;

      contentOverlay.appendChild(title);
      contentOverlay.appendChild(info);

      let rightRemove = "15px";
      let rightNext = "15px";

      if (currentStatus === "assistindo") {
        rightRemove = "115px";
        rightNext = "65px";
      } else if (currentStatus === "para-assistir") {
        rightRemove = "65px";
        rightNext = "15px";
      }

      const btnRemove = document.createElement("button");
      btnRemove.style.position = "absolute";
      btnRemove.style.top = "15px";
      btnRemove.style.right = rightRemove;
      btnRemove.style.backgroundColor = "#e11d48";
      btnRemove.style.color = "white";
      btnRemove.style.border = "none";
      btnRemove.style.borderRadius = "50%";
      btnRemove.style.width = "40px";
      btnRemove.style.height = "40px";
      btnRemove.style.cursor = "pointer";
      btnRemove.style.zIndex = "20";
      btnRemove.innerHTML = `<span class="material-symbols-outlined">delete</span>`;

      btnRemove.addEventListener("click", () => {
        removerFilme(movie.id);
      });

      imageWrapper.appendChild(img);
      imageWrapper.appendChild(overlay);
      imageWrapper.appendChild(contentOverlay);
      imageWrapper.appendChild(btnRemove);

      if (currentStatus === "assistindo") {
        const btnEdit = document.createElement("button");
        btnEdit.style.position = "absolute";
        btnEdit.style.top = "15px";
        btnEdit.style.right = "15px";
        btnEdit.style.backgroundColor = "#3b82f6";
        btnEdit.style.color = "white";
        btnEdit.style.border = "none";
        btnEdit.style.borderRadius = "50%";
        btnEdit.style.width = "40px";
        btnEdit.style.height = "40px";
        btnEdit.style.cursor = "pointer";
        btnEdit.style.zIndex = "20";
        btnEdit.innerHTML = `<span class="material-symbols-outlined">edit</span>`;

        btnEdit.addEventListener("click", () => {
          currentEditId = movie.id;
          timeInput.value = movie.tempoAtual || 0;
          modal.classList.remove("hidden");
        });

        imageWrapper.appendChild(btnEdit);

        const tempoAtual = movie.tempoAtual || 0;
        const progress = Math.min((tempoAtual / 120) * 100, 100);

        const grayBar = document.createElement("div");
        grayBar.className = "gray-bar";

        const redBar = document.createElement("div");
        redBar.className = "red-bar";
        redBar.style.width = `${progress}%`;

        imageWrapper.appendChild(grayBar);
        imageWrapper.appendChild(redBar);
      }

      // Botão para mover para a próxima lista
      if (currentStatus !== "finalizados") {
        const btnNext = document.createElement("button");
        btnNext.style.position = "absolute";
        btnNext.style.top = "15px";
        btnNext.style.right = rightNext;
        btnNext.style.backgroundColor = "#22c55e";
        btnNext.style.color = "white";
        btnNext.style.border = "none";
        btnNext.style.borderRadius = "50%";
        btnNext.style.width = "40px";
        btnNext.style.height = "40px";
        btnNext.style.cursor = "pointer";
        btnNext.style.zIndex = "20";
        btnNext.innerHTML = `<span class="material-symbols-outlined">arrow_forward</span>`;

        btnNext.addEventListener("click", () => {
          avancarFilme(movie.id);
        });

        imageWrapper.appendChild(btnNext);
      }

      li.appendChild(imageWrapper);
      moviesList.appendChild(li);
    });
  };

  const removerFilme = (id) => {
    let minhaLista = JSON.parse(localStorage.getItem("minhaLista")) || [];
    minhaLista = minhaLista.filter((m) => m.id !== id);
    localStorage.setItem("minhaLista", JSON.stringify(minhaLista));
    loadMovies();
  };

  const avancarFilme = (id) => {
    let minhaLista = JSON.parse(localStorage.getItem("minhaLista")) || [];
    const index = minhaLista.findIndex((m) => m.id === id);
    if (index !== -1) {
      const statusAtual = minhaLista[index].status || "para-assistir";
      if (statusAtual === "para-assistir") {
        minhaLista[index].status = "assistindo";
      } else if (statusAtual === "assistindo") {
        minhaLista[index].status = "finalizados";
      }
      localStorage.setItem("minhaLista", JSON.stringify(minhaLista));
      loadMovies();
    }
  };

  // Carrega ao iniciar
  loadMovies();
});

