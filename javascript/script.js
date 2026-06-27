const radkyPojistencu = document.getElementById("seznamPojistencu");

//Při načtení vymaže localStorage a smaže řádky a inicializuje SpravcePojistencu
window.addEventListener("DOMContentLoaded", () => {
    localStorage.removeItem("pojistenci"); 
    radkyPojistencu.innerHTML = "";         
    new SpravcePojistencu(); 
});

