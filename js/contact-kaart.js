<<<<<<< HEAD
const kaart = L.map("kaart").setView([50.78053, 5.46327], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(kaart);

const eigenIcoon = L.icon({
    iconUrl: "images/logo-marker.svg",
    iconSize: [64, 64],
    iconAnchor: [32, 32],
    popupAnchor: [0, -32]
});

const speld = L.marker([50.78053, 5.46327], {
    icon: eigenIcoon,
    alt: "Locatiemarkering van de Grote Markt in Tongeren",
    title: "Grote Markt Tongeren"
}).addTo(kaart);

=======
const kaart = L.map("kaart").setView([50.78053, 5.46327], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(kaart);

const eigenIcoon = L.icon({
    iconUrl: "images/logo-marker.svg",
    iconSize: [64, 64],
    iconAnchor: [32, 32],
    popupAnchor: [0, -32]
});

const speld = L.marker([50.78053, 5.46327], {
    icon: eigenIcoon,
    alt: "Locatiemarkering van de Grote Markt in Tongeren",
    title: "Grote Markt Tongeren"
}).addTo(kaart);

>>>>>>> fdecbd1ef8d447db864e2ed5a91050891cf2a368
speld.bindPopup("<b>Grote Markt</b><br>Centrum van Tongeren").openPopup();