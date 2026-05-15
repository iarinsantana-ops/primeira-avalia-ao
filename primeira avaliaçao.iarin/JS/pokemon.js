
const content = document.getElementById("content");

async function loadPokemon() {

  content.innerHTML = "<p>Carregando Pokémon...</p>";

  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=6");

  const data = await response.json();

  content.innerHTML = "";

  for (let pokemon of data.results) {

    const pokemonResponse = await fetch(pokemon.url);
    const pokemonData = await pokemonResponse.json();

    content.innerHTML += `
      <div class="card">
        <img src="${pokemonData.sprites.front_default}">
        <h3>${pokemonData.name}</h3>
        <p>ID: ${pokemonData.id}</p>
      </div>
    `;
  }
}

