// L'IMPORTATION DE LA FONCTION finduser à PARTIR DU FICHIER data.js

import { finduser } from '../Model/data.js';

// LA RECUPERATION DES ELEMENTS

const loginInput = document.getElementById("mail");
const passwordInput = document.getElementById("password");
const result = document.getElementById("result");
const submitBtn = document.getElementById("submitbtn");
const displaypass=document.getElementById("display");
displaypass.addEventListener("click",handlepassdiplay);

// CETTE FONCTION PERMET DE VERIFIER SI PASSWORD SOUS D'UN TEXTE OU D'UN MOT DE PASSE

function handlepassdiplay(){
    if(passwordInput.type=="password"){
        passwordInput.type="text";
    }
    else{
        passwordInput.type="password";
    }
}

//

submitBtn.addEventListener("click", () => {
    
    // RECUPERER LES VALEURS DES INPUTS
    
    let mail = loginInput.value;
    let password = passwordInput.value;
    
    // VERIFIER SI LES INPUTS SONT VIDES

    if (!mail || !password) {
        result.textContent = "Veuillez remplir tous les champs !";
        result.style.color = "red";
        return;
    }
    // SI LES INPUTS SONT PLEINS
    result.textContent = "Vérification...";
    result.style.color = "orange";

    // On cherche l'utilisateur spécifique dans la base de données data.js
    const currentuser = finduser(mail , password);

    // ON UTILISE SETTIMEOUT() POUR SIMULER LES CHANGEMENTS
    setTimeout(() => {
        //SI L'UTILISATEUR EXISTE DANS LA BASE DE DONNES data.js 
        if (currentuser) {
            result.textContent = "Connexion réussie !";
            result.style.color = "green";

            // ON STOCKE L'USER POUR QUAND PUISSE L'UTILISER DANS UNE AUTRE PAGE
            localStorage.setItem('currentUser', JSON.stringify(currentuser));
            
            setTimeout(() => {
                // REDIRIGER L'UTILISATEUR VERS LA PAGE DASHBOARD APRES LA REUSSITE DU CONNEXION
                window.location.href = "dashboard.html";
            }, 1000);
        }
        //SI L'UTILISATEUR N'EXISTE PAS DANS LA BASE DE DONNES data.js 
        else 
            {
                result.textContent = "Email ou mot de passe est incorrect !";
                result.style.color = "red";
        }
    }, 1000);
});
