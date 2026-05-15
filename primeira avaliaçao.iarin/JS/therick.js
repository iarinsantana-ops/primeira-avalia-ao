

async function loadRickMorty() {

  content.innerHTML = "<p>Carregando personagens...</p>";

  const response = await fetch("https://rickandmortyapi.com/api/character");

  const data = await response.json();

  content.innerHTML = "";

  data.results.slice(0, 6).forEach(character => {

    content.innerHTML += `
      <div class="card">
        <img src="${character.image}">
        <h3>${character.name}</h3>
        <p>Status: ${character.status}</p>
      </div>
    `;
  });
}