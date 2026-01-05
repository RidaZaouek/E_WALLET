
//RECUPERER LES ELEMENTS
const MontantInput=document.getElementById("inputnumber");
const btnrecharger=document.getElementById("boutton_recharger");
const display_rech=document.getElementById("display-mss-recharge");

//RECUPERER L'UTILISATEUR ACTTUEL

const cuurentuser=JSON.parse(localStorage.getItem("currentUser"));

function rechargerPromise(user,montant){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(!montant || montant<=0){
                reject("LE MONTANT EST INVALIDE");
            }
            else{
                user.balance+=montant;
                resolve("LE RECHARGE EST EFFECTUE AVEC SUCCES");      
            }
        },2000);


    })
}


btnrecharger.addEventListener("click",handlerecharge);

function handlerecharge(){

    const montant=MontantInput.value;

    rechargerPromise(cuurentuser,montant)
    .then((message)=>{
        localStorage.setItem("currentUser",JSON.stringify(cuurentuser));
        display_rech.textContent=message;
        display_rech.style.color="green";
        setTimeout(()=>{
            window.location.href="dashboard.html";
        },1000)
    })
    .catch((message)=>{
        display_rech.textContent=message;
        display_rech.style.color="red";
    })

}

