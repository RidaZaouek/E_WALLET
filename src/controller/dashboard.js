import{finduserbymail}from"/src/model/data.js";
const currentuser=JSON.parse(localStorage.getItem("currentUser"));

if(!currentuser){
    alert("aucun utilisateur est connecté");
    window.location.href="/src/view/login.html";
}

const message=document.getElementById("welcome_message");
message.textContent="WELCOME "+currentuser.name;

const solde=document.getElementById("balance");
solde.textContent=currentuser.balance+"MAD";

const select=document.getElementById("type");
const transactions=document.getElementById("transactions-body");

function displaytransactions(array){
    transactions.innerHTML="";
    if(!array || array.length===0){
        transactions.innerHTML="<tr><td>aucune transation est ajoutée</td></tr>";
        return;
    }
    array.forEach(item => {
        const tr=document.createElement("tr");
        tr.innerHTML=`
        <td>${item.date}</td>
        <td>${item.description}</td>
        <td>${item.type}</td>
        <td>${item.amount} DH</td>
        `;
    transactions.appendChild(tr); 
});
}
const btnpayer=document.getElementById("payer");

btnpayer.addEventListener("click",handlepayer);

function handlepayer(){
    window.location.href="payer.html";
}

// RECUPERER L ELEMENT RECHARHER
const btnrecharger=document.getElementById("recharger");

btnrecharger.addEventListener("click",handlerecharge);

function handlerecharge(){
    setTimeout(() =>{
        window.location.href="recharger.html";
        
    }, 1000);
}
