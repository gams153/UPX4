const distanciaInput = document.getElementById("distancia");
const kmValue = document.getElementById("kmValue");

let graficoTempo, graficoCusto, graficoCO2;

distanciaInput.oninput = () => {
  kmValue.innerText = distanciaInput.value;
};

function calcular(d) {
  return {
    carro: {
      tempo: (d / 30) * 60,
      custo: d * 0.75,
      co2: d * 0.21
    },
    onibus: {
      tempo: (d / 18) * 60,
      custo: 4.40,
      co2: d * 0.08
    },
    bike: {
      tempo: (d / 15) * 60,
      custo: 0,
      co2: 0
    },
    caminhada: {
      tempo: (d / 5) * 60,
      custo: 0,
      co2: 0
    }
  };
}

function formatarTempo(min) {
  if (min >= 60) {
    let h = Math.floor(min / 60);
    let m = Math.round(min % 60);
    return `${h}h ${m}min`;
  }
  return `${Math.round(min)} min`;
}

function criarCard(nome, dados, destaque="") {
  return `
    <div class="card ${destaque}">
      <h3>${nome}</h3>
      <div class="info">⏱ Tempo: ${formatarTempo(dados.tempo)}</div>
      <div class="info">💰 Custo: R$ ${dados.custo.toFixed(2)}</div>
      <div class="info">🌱 CO₂: ${dados.co2.toFixed(2)} kg</div>
    </div>
  `;
}

function gerarGraficos(r) {
  const labels = ["Carro", "Ônibus", "Bicicleta", "Caminhada"];

  const tempo = [r.carro.tempo, r.onibus.tempo, r.bike.tempo, r.caminhada.tempo];
  const custo = [r.carro.custo, r.onibus.custo, r.bike.custo, r.caminhada.custo];
  const co2 = [r.carro.co2, r.onibus.co2, r.bike.co2, r.caminhada.co2];

  if (graficoTempo) graficoTempo.destroy();
  if (graficoCusto) graficoCusto.destroy();
  if (graficoCO2) graficoCO2.destroy();

  graficoTempo = new Chart(document.getElementById("graficoTempo"), {
    type: "bar",
    data: { labels, datasets: [{ data: tempo }] },
    options: { indexAxis: 'y' }
  });

  graficoCusto = new Chart(document.getElementById("graficoCusto"), {
    type: "bar",
    data: { labels, datasets: [{ data: custo }] },
    options: { indexAxis: 'y' }
  });

  graficoCO2 = new Chart(document.getElementById("graficoCO2"), {
    type: "bar",
    data: { labels, datasets: [{ data: co2 }] },
    options: { indexAxis: 'y' }
  });
}

function simular() {
  const d = parseFloat(distanciaInput.value);
  const r = calcular(d);

  let maisRapido = Object.keys(r).reduce((a, b) => r[a].tempo < r[b].tempo ? a : b);
  let maisBarato = Object.keys(r).reduce((a, b) => r[a].custo < r[b].custo ? a : b);
  let maisVerde = Object.keys(r).reduce((a, b) => r[a].co2 < r[b].co2 ? a : b);

  let html = "";

  html += criarCard("🚗 Carro", r.carro, maisRapido==="carro" ? "destaque" : "");
  html += criarCard("🚌 Ônibus", r.onibus, maisRapido==="onibus" ? "destaque" : "");
  html += criarCard("🚴 Bicicleta", r.bike, maisBarato==="bike" ? "destaque" : "");
  html += criarCard("🚶 Caminhada", r.caminhada, maisVerde==="caminhada" ? "destaque" : "");

  document.getElementById("resultados").innerHTML = html;

  gerarGraficos(r);
}