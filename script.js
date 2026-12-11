const materiais = [
  {
    titulo: "Resumo Leis de Mendel.pdf",
    tipo: "PDF",
    topico: "Genética"
  },
  {
    titulo: "Aula: Heredogramas e Probabilidade",
    tipo: "Vídeo",
    topico: "Genética"
  },
  {
    titulo: "Foto da lousa — Cruzamento teste",
    tipo: "Imagem",
    topico: "Genética"
  },
  {
    titulo: "Linha do tempo — Primeira República",
    tipo: "PDF",
    topico: "História"
  },
  {
    titulo: "Mapa mental — Funções do 2º grau",
    tipo: "Anotação",
    topico: "Matemática"
  }
];

const filtroTopico = document.getElementById("filtro-topico");
const novoTitulo = document.getElementById("novo-titulo");
const novoTipo = document.getElementById("novo-tipo");
const novoTopico = document.getElementById("novo-topico");
const btnAdicionar = document.getElementById("btn-adicionar");
const mural = document.getElementById("mural");
const contador = document.getElementById("contador");

function renderizarMural() {
  const topicoSelecionado = filtroTopico.value;
  const itensFiltrados =
    topicoSelecionado === "Todos"
      ? materiais
      : materiais.filter((item) => item.topico === topicoSelecionado);

  contador.textContent = `${itensFiltrados.length} material(is) exibido(s) em "${topicoSelecionado}".`;

  if (itensFiltrados.length === 0) {
    mural.innerHTML = `<div class="vazio">Nenhum material encontrado para este tópico ainda.</div>`;
    return;
  }

  mural.innerHTML = itensFiltrados
    .map(
      (item) => `
      <article class="card">
        <span class="badge">${item.tipo}</span>
        <span class="topico-texto">Tópico: ${item.topico}</span>
        <h2>${item.titulo}</h2>
      </article>
    `
    )
    .join("");
}

function adicionarMaterial() {
  const tituloLimpo = novoTitulo.value.trim();
  if (!tituloLimpo) {
    novoTitulo.focus();
    return;
  }

  materiais.unshift({
    titulo: tituloLimpo,
    tipo: novoTipo.value,
    topico: novoTopico.value
  });

  novoTitulo.value = "";
  renderizarMural();
}

filtroTopico.addEventListener("change", renderizarMural);
btnAdicionar.addEventListener("click", adicionarMaterial);
novoTitulo.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    adicionarMaterial();
  }
});

renderizarMural();
