"use strict"

//info ved blå musling 
const muslingForInfo = document.getElementById('info-ved-musling');
const muslingInfo = document.getElementById('info-ved-musling');

let infoShowTimer;
let infoHideTimer; 

muslingForInfo.addEventListener("click", () => {
  clearTimeout(infoShowTimer);
  clearTimeout(infoHideTimer);
  muslingInfo.hidden = true;   
  
  infoShowTimer = setTimeout( () => {
    muslingInfo.hidden = false; 

    infoHideTimer = setTimeout( () => {
        muslingInfo.hidden = true;
    }, 4000);    
    }, 3500);
  });


  //søstjerne der bevæger sig//
  const soestjerne = document.getElementById("soestjerne");
const stadier = 
    [
    "img/Soestjerne1.svg", 
    "img/Soestjerne2.svg", 
    "img/Soestjerne3.svg", 
    "img/Soestjerne4.svg" 
    ];

    stadier.forEach((sti) => {
    const forudindlaes = new Image ();
    forudindlaes.src = `img/${sti}.svg`;
    }); 

let aktueltStadie = 0;
 function naesteStadie() {
    aktueltStadie = aktueltStadie + 1;
    if (aktueltStadie >= stadier.length) {
        aktueltStadie = 0;
    }
    soestjerne.src = `img/${stadier[aktueltStadie]}.svg`;
 }

 soestjerne.addEventListener("click", naesteStadie);