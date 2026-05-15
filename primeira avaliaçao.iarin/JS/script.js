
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


   
async function loadCountries() {

  content.innerHTML = "<p>Carregando países...</p>";

  try {

  const response = await fetch(
  "https://restcountries.com/v3.1/independent?status=true"
);

    const data = await response.json();

    content.innerHTML = "";

    data.slice(0, 6).forEach(country => {

      content.innerHTML += `
        <div class="card">
          <img src="${country.flags.png}" alt="Bandeira">
          
          <h3>${country.name.common}</h3>

          <p>
            Capital: 
            ${country.capital ? country.capital[0] : "Não informada"}
          </p>

          <p>
            Região: ${country.region}
          </p>
        </div>
      `;
    });

  } catch(error) {

    console.log(error);

    content.innerHTML = `
      <p>Erro ao carregar países.</p>
    `;
  }
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

    
