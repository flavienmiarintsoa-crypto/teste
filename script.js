// MESSAGE BIENVENUE

console.log("Bienvenue sur le site vitrine !");


// CHANGER LE TITRE AUTOMATIQUEMENT

const titre = document.getElementById("titre");

setInterval(() => {

    if(titre.innerHTML ==
       "Création de Sites Web Modernes"){

        titre.innerHTML =
        "Bienvenue sur Notre Site";

    }else{

        titre.innerHTML =
        "Création de Sites Web Modernes";

    }

},3000);


// FORMULAIRE CONTACT

const formulaire =
document.getElementById("formulaire");

formulaire.addEventListener("submit",

function(e){

    e.preventDefault();

    const nom =
    document.getElementById("nom").value;

    alert(
    "Merci " + nom +
    " ! Votre message a été envoyé."
    );

    formulaire.reset();

});