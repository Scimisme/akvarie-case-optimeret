"use strict";

const gulfisk = {
  navn: "Bubbles",
  foede: "Kirurgfisken, Bubbles spiser alger fra klipper og koraller",
  levevis: "Han lever i Koralrev ved Det Indiske Ocean",
  levealder: "Han bliver mellem 5-10 år",
  stoerrelse: "Han kan blive mellem 15-40 cm stor",
  humoer: "Bubbles er nysgerrig og lidt territorial overfor deres hjem",
};


const kiste = document.getElementById("skattekiste");


const lukketKiste = "img/skattekiste_statisk.svg";
const aabenKiste = "img/skattekiste_aaben.svg";

let erKisteAaben = false;

//funktionen der får kisten il at åbne sig. Henter svg som er kaldet ved aaben/lukket.
function skiftKiste(event) {
    erKisteAaben = !erKisteAaben;
    kiste.src = erKisteAaben ? aabenKiste : lukketKiste;
    kiste.classList.toggle("aktiv", erKisteAaben);
    svoemHenTilKiste();
}
//Kisten skifter mellem åben og luk
kiste.addEventListener("click", skiftKiste);

const fiskeSamling = document.getElementById("fiskeSamling");

function svoemHenTilKiste() {
    fiskeSamling.classList.toggle("vedKiste", erKisteAaben);
}


// ---------- Infoboks ved klik på en fisk ----------
const infoBoks = document.getElementById("gulkirurgfisk-info-boks");
const infoKnap = document.getElementById("kirurgfisk-knap");
const lukInfo = document.getElementById("luk-info-boks");


function visInfo(event) {
  infoBoks.classList.add("synlig");
}

function LukInfo(event) {
  infoBoks.classList.remove("synlig");
}

lukInfo.addEventListener("click", LukInfo);
infoKnap.addEventListener("click", visInfo);
