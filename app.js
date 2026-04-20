const API_KEY = "c38cf7ec0e5259563da4967bb2db7be3"; // Substitua pela sua chave do OpenWeatherMap
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");
const errorP = document.getElementById("error");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

searchBtn.addEventListener("click", buscarClima);

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") buscarClima();
});

async function buscarClima() {
  const cidade = cityInput.value.trim();
  if (!cidade) return;

  esconder(resultDiv);
  esconder(errorP);

  try {
    const resposta = await fetch(
      `${API_URL}?q=${encodeURIComponent(cidade)}&appid=${API_KEY}&units=metric&lang=pt_br`
    );

    if (!resposta.ok) {
      throw new Error("Cidade não encontrada.");
    }

    const dados = await resposta.json();

    cityName.textContent = `${dados.name}, ${dados.sys.country}`;
    temperature.textContent = `${Math.round(dados.main.temp)}°C`;
    condition.textContent = dados.weather[0].description;

    mostrar(resultDiv);
  } catch (erro) {
    errorP.textContent = erro.message;
    mostrar(errorP);
  }
}

function mostrar(el) { el.classList.remove("hidden"); }
function esconder(el) { el.classList.add("hidden"); }
