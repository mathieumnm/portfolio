<<<<<<< HEAD
async function laadDemoKlanten() {
    const klantenLijst = document.getElementById("klanten-lijst");
    const klantTemplate = document.getElementById("klant-template");
    const klantenStatus = document.getElementById("klanten-status");

    try {
        const antwoord = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!antwoord.ok) {
            throw new Error("De demo-klanten konden niet worden opgehaald.");
        }

        const klanten = await antwoord.json();

        if (klanten.length === 0) {
            klantenStatus.textContent = "Er zijn momenteel geen demo-klanten.";
            return;
        }

        klanten.forEach((klant) => {
            const kaartje = klantTemplate.content.cloneNode(true);

            kaartje.querySelector(".klant-naam").textContent = klant.name;
            kaartje.querySelector(".klant-bedrijf").textContent =
                `Bedrijf: ${klant.company.name}`;
            kaartje.querySelector(".klant-email").textContent =
                `E-mail: ${klant.email}`;

            klantenLijst.appendChild(kaartje);
        });

        klantenStatus.textContent = "";
    } catch (fout) {
        klantenStatus.textContent = "De demo-klanten konden niet geladen worden.";
        console.error(fout);
    }
}

=======
async function laadDemoKlanten() {
    const klantenLijst = document.getElementById("klanten-lijst");
    const klantTemplate = document.getElementById("klant-template");
    const klantenStatus = document.getElementById("klanten-status");

    try {
        const antwoord = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!antwoord.ok) {
            throw new Error("De demo-klanten konden niet worden opgehaald.");
        }

        const klanten = await antwoord.json();

        if (klanten.length === 0) {
            klantenStatus.textContent = "Er zijn momenteel geen demo-klanten.";
            return;
        }

        klanten.forEach((klant) => {
            const kaartje = klantTemplate.content.cloneNode(true);

            kaartje.querySelector(".klant-naam").textContent = klant.name;
            kaartje.querySelector(".klant-bedrijf").textContent =
                `Bedrijf: ${klant.company.name}`;
            kaartje.querySelector(".klant-email").textContent =
                `E-mail: ${klant.email}`;

            klantenLijst.appendChild(kaartje);
        });

        klantenStatus.textContent = "";
    } catch (fout) {
        klantenStatus.textContent = "De demo-klanten konden niet geladen worden.";
        console.error(fout);
    }
}

>>>>>>> fdecbd1ef8d447db864e2ed5a91050891cf2a368
laadDemoKlanten();