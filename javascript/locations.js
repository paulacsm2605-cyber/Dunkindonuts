'use strict';

const showLocations = (() => {
  const cdmxHours = 'Lunes a domingo, 9:00 a 22:00';
  const cdmxBranches = [
    {
      id: 'mitikah',
      name: 'Mítikah',
      address: 'Av. Río Churubusco 601, Xoco, Benito Juárez, 03330',
      coordinates: [19.360017, -99.1684915],
      directions: 'https://maps.app.goo.gl/XpSpbMi2PdRxbVaW7',
      hours: cdmxHours,
    },
    {
      id: 'buenavista',
      name: 'Forum Buenavista',
      address: 'Eje 1 Norte (Mosqueta) 259, Buenavista, Cuauhtémoc, 06350',
      coordinates: [19.4469957, -99.1521347],
      directions: 'https://maps.app.goo.gl/Fsxs1odapi2SMZM56',
      hours: cdmxHours,
    },
    {
      id: 'tepeyac',
      name: 'Parque Tepeyac',
      address: 'Av. Ing. Eduardo Molina 6730, Granjas Modernas, Gustavo A. Madero, 07460',
      coordinates: [19.4779977, -99.099149],
      directions: 'https://maps.app.goo.gl/qqNuXGbnVRwXGztM9',
      hours: cdmxHours,
    },
  ];
  const edomexBranches = [
    {
      id: 'las-americas',
      name: 'Centro Comercial Las Américas',
      address: 'Av. Central s/n, local PB-24B, Las Américas, Ecatepec de Morelos, 55076',
      coordinates: [19.5844066, -99.0234269],
      directions: 'https://maps.app.goo.gl/eNubjjCMB7JeCuzRA',
      hours: 'Lunes a domingo, 9:00 a 21:30',
    },
    {
      id: 'plaza-aragon',
      name: 'Plaza Aragón',
      address: 'Av. Carlos Hank González 120, Rinconada de Aragón, Ecatepec de Morelos, 55140',
      coordinates: [19.53082, -99.02706],
      directions: 'https://www.google.com/maps/search/?api=1&query=Dunkin%20Plaza%20Arag%C3%B3n%2C%20Ecatepec',
      mapNote: 'El punto indica el centro comercial.',
    },
    {
      id: 'toreo',
      name: 'Toreo Parque Central',
      address: 'Blvd. Manuel Ávila Camacho 5, Lomas de Sotelo, Naucalpan de Juárez, 53390',
      coordinates: [19.4546883, -99.2192761],
      directions: 'https://maps.app.goo.gl/5679kAqTCciUAyMu7',
      hours: 'Lunes a jueves, 7:00 a 21:30. Viernes, 8:00 a 21:30. Sábado y domingo, 9:00 a 22:30.',
    },
  ];
  const monterreyBranches = [
    {
      id: 'contry', name: 'Contry',
      address: 'Av. Eugenio Garza Sada Sur 602, Arroyo Seco, Monterrey, 64740',
      coordinates: [25.6389316, -100.2860475],
      directions: 'https://maps.app.goo.gl/gmEdSYYY51Gac89h6',
      hours: '7:00 a 22:00',
    },
    {
      id: 'park-point', name: 'Park Point',
      address: 'Av. Paseo de los Leones 99, Cumbres Elite, Sector Villas, Monterrey, 64349',
      coordinates: [25.7384954, -100.4050529],
      directions: 'https://maps.app.goo.gl/EN97RpvH5os2AVSa7',
      hours: 'Lunes a domingo, 7:00 a 22:00',
    },
    {
      id: 'citadel', name: 'Citadel',
      address: 'Av. Miguel Alemán 526A, La Fe, San Nicolás de los Garza, 66477',
      coordinates: [25.7262201, -100.2150351],
      directions: 'https://maps.app.goo.gl/ApYbNMKiY5FzwjnD7',
      hours: '8:00 a 21:00',
    },
    {
      id: 'valle-oriente', name: 'Valle Oriente',
      address: 'Av. Lázaro Cárdenas 1000, Zona Valle Oriente, Monterrey, 64750',
      coordinates: [25.6380981, -100.3142795],
      directions: 'https://maps.app.goo.gl/2uNYnzRyq8B9R48b6',
      hours: '9:00 a 21:00',
    },
    {
      id: 'alquimia', name: 'Alquimia',
      address: 'Carretera Nacional 3972, Monterrey, 64985',
      coordinates: [25.5214556, -100.2034029],
      directions: 'https://maps.app.goo.gl/qLBmDAdBWSm8nKTR9',
      hours: '8:00 a 21:00',
    },
  ];
  const regions = [
    { id: 'cdmx', name: 'Ciudad de México', branches: cdmxBranches },
    { id: 'edomex', name: 'Estado de México', branches: edomexBranches },
    { id: 'monterrey', name: 'Monterrey', branches: monterreyBranches },
  ];
  const branches = regions.flatMap((region) => region.branches);
  const list = document.querySelector('#store-list');
  const mapPanel = document.querySelector('#locations-map');
  const reset = document.querySelector('#map-reset');
  let map;

  function directionsLink(branch, className = '') {
    return `<a class="${className}" href="${branch.directions}" target="_blank" rel="noopener noreferrer" aria-label="Cómo llegar a ${branch.name}">Cómo llegar</a>`;
  }

  function renderDirectory(hasMap) {
    list.innerHTML = regions.map((region) => `<details id="stores-${region.id}" class="store-region" name="store-regions">
      <summary>${region.name}</summary>
      <ul class="store-list">${region.branches.map((branch) => `<li class="store-card">
        <h3>${branch.name}</h3>
        <p>${branch.address}</p>
        ${branch.hours ? `<p class="store-detail">${branch.hours}</p>` : ''}
        ${branch.mapNote ? `<p class="store-detail">${branch.mapNote}</p>` : ''}
        <div class="store-card-actions">
          ${hasMap ? `<button class="text-link" type="button" data-store="${branch.id}" aria-label="Ver ${branch.name} en el mapa">Ver en el mapa</button>` : ''}
          ${directionsLink(branch, 'text-link')}
        </div>
      </li>`).join('')}</ul>
    </details>`).join('');
  }

  function addMapBackground() {
    const labelNames = new Set(['Azcapotzalco', 'Benito Juárez', 'Coyoacán', 'Cuauhtémoc', 'Gustavo A. Madero', 'Miguel Hidalgo', 'Venustiano Carranza']);
    const labels = L.layerGroup().addTo(map);
    L.geoJSON(cdmxBoundaries, {
      interactive: false,
      style: { color: '#8f8792', weight: 1.25, fillColor: '#f6f4f6', fillOpacity: .24 },
      onEachFeature(feature, layer) {
        const name = feature.properties.name;
        if (!labelNames.has(name)) return;
        const icon = L.divIcon({ html: name, className: 'map-borough-label', iconSize: [116, 18] });
        labels.addLayer(L.marker(layer.getBounds().getCenter(), { icon, interactive: false, keyboard: false, zIndexOffset: -500 }));
      },
    }).addTo(map);

    if (location.protocol === 'http:' || location.protocol === 'https:') {
      const streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      });
      streets.once('tileload', () => { map.removeLayer(labels); });
      streets.addTo(map);
    }
  }

  return function openLocations() {
    if (map) {
      map.invalidateSize({ pan: false });
      return;
    }

    const hasMap = typeof L !== 'undefined' && typeof cdmxBoundaries !== 'undefined';
    renderDirectory(hasMap);
    if (!hasMap) {
      mapPanel.textContent = 'Consulta las direcciones de las sucursales en la lista.';
      return;
    }

    map = L.map(mapPanel, { minZoom: 4, maxZoom: 18, scrollWheelZoom: false, zoomControl: false });
    map.attributionControl.setPrefix(false);
    L.control.zoom({ position: 'topright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(map);
    const fitBranches = (visibleBranches) => {
      map.closePopup();
      const bounds = L.latLngBounds(visibleBranches.map((branch) => branch.coordinates));
      map.fitBounds(bounds, { padding: [32, 32], maxZoom: 13, animate: false });
    };
    fitBranches([...cdmxBranches, ...edomexBranches]);
    addMapBackground();

    const storeIcon = L.divIcon({ html: '<span class="store-pin" aria-hidden="true"></span>', className: 'branch-marker', iconSize: [26, 26], iconAnchor: [13, 25], popupAnchor: [0, -26] });
    const markers = new Map(branches.map((branch) => {
      const marker = L.marker(branch.coordinates, { icon: storeIcon, title: branch.name, alt: branch.name });
      marker.addTo(map).bindPopup(`<strong>${branch.name}</strong><p>${branch.address}</p>${branch.mapNote ? `<p>${branch.mapNote}</p>` : ''}${directionsLink(branch)}`);
      marker.getElement().setAttribute('aria-label', branch.name);
      return [branch.id, marker];
    }));

    list.addEventListener('click', (event) => {
      const button = event.target.closest('[data-store]');
      if (!button) return;
      const marker = markers.get(button.dataset.store);
      mapPanel.scrollIntoView({ block: 'nearest' });
      mapPanel.focus({ preventScroll: true });
      map.setView(marker.getLatLng(), 14, { animate: false });
      marker.openPopup();
    });
    for (const region of regions) {
      const card = document.getElementById(`stores-${region.id}`);
      card.addEventListener('toggle', () => { if (card.open) fitBranches(region.branches); });
    }
    reset.hidden = false;
    reset.addEventListener('click', () => fitBranches(branches));
  };
})();
