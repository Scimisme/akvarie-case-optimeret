"use strict"

//info ved blå musling 
const muslingForInfo = document.getElementById('soestjerne-info-boks');
const muslingInfo = document.getElementById('soestjerne-info-boks');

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
    "soestjerne1", 
    "soestjerne2", 
    "soestjerne3", 
    "soestjerne4" 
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