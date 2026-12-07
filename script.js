
const kundevalg = document.getElementById("kundevalg");

function vaelgKunde(type) {
    localStorage.setItem("kundetype", type);
    document.body.dataset.kundetype = type;
    kundevalg.close();
}

function skiftKunde() {
    kundevalg.showModal();
}

const gemtKundetype = localStorage.getItem("kundetype");

if (gemtKundetype === "privat" || gemtKundetype === "erhverv") {
    vaelgKunde(gemtKundetype);
} else {
    kundevalg.showModal();
}
function vaelgKunde(type) {
    localStorage.setItem("kundetype", type);
    document.body.dataset.kundetype = type;

    document.getElementById("aktiv-kundetype").textContent =
        type === "privat" ? "Privat" : "Erhverv";

    kundevalg.close();
}
