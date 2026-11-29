const kaart = L.map("kaart").setView([50.78053, 5.46327], 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(kaart);

const speld = L.marker([50.78053, 5.46327]).addTo(kaart);

speld.bindPopup("<b>Grote Markt</b><br>Centrum van Tongeren").openPopup();