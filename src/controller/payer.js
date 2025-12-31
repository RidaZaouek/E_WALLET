const currentUser=JSON.parse(localStorage.getItem("currentUser"));

if(!currentUser){
    alert("d'abord il faut connecter");
    window.location.href="login.html";
}


function payerPromise(user, montant, description) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (!montant || montant <= 0) {
                reject("Le Montant est  invalide");
            } 
            else if (!description) {
                reject("La Description est obligatoire");
            } 
            else if (montant > user.balance) {
                reject("Le Solde est insuffisant");
            } 
            else {
                user.balance -= montant;
                resolve("LE PAIEMENT EST REUSSI");
            }

        }, 1000);
    });
}


const btnValider = document.getElementById("btnValider");
const msg = document.getElementById("message");

btnValider.addEventListener("click",func1);

function func1(){

    const montant = parseInt(document.getElementById("amount").value);

    payerPromise(currentUser, montant, description)

.then((message) => {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    msg.textContent = message;
    msg.style.color = "green";

    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 2000);
})

.catch(error => {
    msg.textContent = error;
    msg.style.color = "red";
});


}