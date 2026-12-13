<<<<<<< HEAD
const lijst = document.getElementById("projectenlijst");
const template = document.getElementById("project-template");
const melding = document.getElementById("melding");

fetch("json/projecten.json")
    .then(response => {
        if (!response.ok) {
            throw new Error(`JSON ophalen mislukt: ${response.status}`);
        }

        return response.json();
    })
    .then(data => {
        lijst.textContent = "";

        if (data.projecten.length === 0) {
            melding.textContent = "Er zijn nog geen projecten om te tonen.";
            return;
        }

        melding.textContent = "";

        for (const project of data.projecten) {
            const kaartje = template.content.cloneNode(true);

            kaartje.querySelector('[data-veld="titel"]').textContent = project.titel;
            kaartje.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;

            const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
            afbeelding.src = project.afbeelding;
            afbeelding.alt = project.alt;

            const link = kaartje.querySelector('[data-veld="link"]');
            link.href = project.link;

            lijst.append(kaartje);
        }
    })
    .catch(error => {
        melding.textContent = "De projecten konden niet worden geladen. Probeer het later opnieuw.";
        console.error(error);
=======
const lijst = document.getElementById("projectenlijst");
const template = document.getElementById("project-template");
const melding = document.getElementById("melding");

fetch("json/projecten.json")
    .then(response => {
        if (!response.ok) {
            throw new Error(`JSON ophalen mislukt: ${response.status}`);
        }

        return response.json();
    })
    .then(data => {
        lijst.textContent = "";

        if (data.projecten.length === 0) {
            melding.textContent = "Er zijn nog geen projecten om te tonen.";
            return;
        }

        melding.textContent = "";

        for (const project of data.projecten) {
            const kaartje = template.content.cloneNode(true);

            kaartje.querySelector('[data-veld="titel"]').textContent = project.titel;
            kaartje.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;

            const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
            afbeelding.src = project.afbeelding;
            afbeelding.alt = project.alt;

            const link = kaartje.querySelector('[data-veld="link"]');
            link.href = project.link;

            lijst.append(kaartje);
        }
    })
    .catch(error => {
        melding.textContent = "De projecten konden niet worden geladen. Probeer het later opnieuw.";
        console.error(error);
>>>>>>> fdecbd1ef8d447db864e2ed5a91050891cf2a368
    });