const { use } = require("react");

const loginBtn = document.getElementById("Loginbtn");
loginBtn.addEventListener("click",handlLogin);

function handlLogin(){
    loginBtn.textContent="Loading...";
    setTimeout(() => {
        window.location.href="login.html";
    },1000);
}
