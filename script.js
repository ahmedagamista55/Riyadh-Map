const map = L.map('map').setView([24.7136, 46.6753], 13); // Riyadh center

// Load OSM tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Add landmark markers
const places = [
  {
    name: "Kingdom Centre Tower",
    coords: [24.7117, 46.6740],
    description: "A landmark skyscraper with a sky bridge and shopping mall."
  },
  {
    name: "Al-Masmak Fortress",
    coords: [24.6319, 46.7130],
    description: "Historic fort from the late 19th century, key to Saudi unification."
  },
  {
    name: "National Museum of Saudi Arabia",
    coords: [24.6486, 46.7104],
    description: "Large museum with exhibits on Saudi culture, heritage, and history."
  },
  {
    name: "Riyadh Zoo",
    coords: [24.6905, 46.7314],
    description: "Popular zoo with a variety of animals and a family-friendly environment."
  }
];

places.forEach(place => {
  L.marker(place.coords)
    .addTo(map)
    .bindPopup(`<b>${place.name}</b><br>${place.description}`);
});
