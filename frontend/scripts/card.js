class Card extends HTMLElement {
  constructor() {
    super();

    this.shadow = this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    const titulo = this.getAttribute("titulo") || "Título Padrão";
    const conteudo =
      this.getAttribute("conteudo") || "Conteúdo padrão do card.";
    this.shadow.innerHTML = `
      <style>
        .card {
          border-radius: 8px;
          padding: 24px;
          margin: 10px;
          background-color: #122131;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          font-family: sans-serif;
          display: flex;
          justify-content: space-between;
        } 
      </style>
      
      <div class="card"> 
        <slot></slot> 
      </div>
    `;
  }
}

customElements.define("card-custom", Card);
