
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