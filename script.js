/*script.js*/
// Inicializa o mapa centralizado em São Paulo
const map = L.map('map').setView([-23.55052, -46.633308], 13);

// Adiciona o mapa do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Grupo de marcadores
const markers = L.layerGroup().addTo(map);

// Marcador inicial
const marcadorInicial = L.marker([-23.55052, -46.633308]).addTo(markers);
marcadorInicial.bindPopup("<b>São Paulo</b><br>Centro").openPopup();

// Clica no mapa para adicionar marcadores
map.on("click", (e) => {
  const m = L.marker(e.latlng).addTo(markers);
  m.bindPopup(`Marcador em:<br>Lat: ${e.latlng.lat.toFixed(5)}, Lng: ${e.latlng.lng.toFixed(5)}`);
});

// Botão: Localizar usuário
document.getElementById("btn-locate").addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("Geolocalização não suportada");
    return;
  }

  navigator.geolocation.getCurrentPosition((position) => {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;
    map.setView([lat, lng], 15);
    const marker = L.marker([lat, lng]).addTo(markers);
    marker.bindPopup("<b>Você está aqui</b>").openPopup();
  }, () => {
    alert("Não foi possível obter a localização.");
  });
});

// Botão: Buscar coordenadas digitadas
document.getElementById("btn-search").addEventListener("click", () => {
  const input = document.getElementById("search-input").value.trim();
  if (!input.includes(",")) {
    alert("Formato inválido. Use lat,lng");
    return;
  }

  const [latStr, lngStr] = input.split(",");
  const lat = parseFloat(latStr);
  const lng = parseFloat(lngStr);

  if (isNaN(lat) || isNaN(lng)) {
    alert("Coordenadas inválidas");
    return;
  }

  map.setView([lat, lng], 15);
  const marker = L.marker([lat, lng]).addTo(markers);
  marker.bindPopup(`<b>Coordenadas</b><br>${lat}, ${lng}`).openPopup();
});

// Botão: Limpar marcadores
document.getElementById("btn-clear").addEventListener("click", () => {
  markers.clearLayers();
});

// Botão: Buscar cidade por nome (usando Nominatim)
document.getElementById("btn-search-city").addEventListener("click", async () => {
  const cityName = document.getElementById("city-input").value.trim();
  if (!cityName) {
    alert("Digite o nome de uma cidade.");
    return;
  }

  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName)}`;

  try {
    const response = await fetch(url, {
      headers: {
        'Accept-Language': 'pt-BR'
      }
    });

    const results = await response.json();

    if (results.length === 0) {
      alert("Cidade não encontrada.");
      return;
    }

    const { lat, lon, display_name } = results[0];
    const latitude = parseFloat(lat);
    const longitude = parseFloat(lon);

    map.setView([latitude, longitude], 13);
    const marker = L.marker([latitude, longitude]).addTo(markers);
    marker.bindPopup(`<b>${display_name}</b>`).openPopup();
  } catch (error) {
    alert("Erro ao buscar a cidade. Tente novamente.");
    console.error(error);
  }
});










