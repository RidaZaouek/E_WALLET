import { finduser } from '../Model/data.js';

const loginInput = document.getElementById("mail");
const passwordInput = document.getElementById("password");
const result = document.getElementById("result");
const submitBtn = document.getElementById("submitbtn");

submitBtn.addEventListener("click", () => {
    let mail = loginInput.value;
    let password = passwordInput.value;

    if (!mail || !password) {
        result.textContent = "Veuillez remplir tous les champs !";
        result.style.color = "red";
        return;
    }

    result.textContent = "Vérification...";
    result.style.color = "orange";

    // On cherche l'utilisateur spécifique dans la base de données data.js
    const currentuser = finduser(mail , password);

    setTimeout(() => {
        if (currentuser) {
            result.textContent = "Connexion réussie !";
            result.style.color = "green";
            localStorage.setItem('currentUser', JSON.stringify(currentuser));
            
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 500);
        } else 
            {
                result.textContent = "Email ou mot de passe est incorrect !";
                result.style.color = "red";
        }
    }, 1000);
});
