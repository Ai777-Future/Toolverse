const login = document.getElementById('Log-in-btn');
const register = document.getElementById('Register-btn');
const LoginBtn = document.getElementById("Log-in-btn");
const RegisterBtn = document.getElementById("Register-btn");
const inputFields = document.getElementById("login-detail");
const inputEmail = document.getElementById("login-email");
const inputPass = document.getElementById("login-pass");
const inputConfirmPass = document.getElementById("confirm-pass");
const logText = document.getElementById("Log-txt");
const registerText = document.getElementById("Register-Text");

login.addEventListener("click", function(){
    // window.location.href = "../index.html";
    
    // RegisterBtn.style.display = "block";
    inputFields.style.display = "none";
    inputConfirmPass.style.display = "none";
    logText.style.display = "block";
    registerText.style.display = "none";
})

register.addEventListener("click", function(){
    // RegisterBtn.style.display = "none";
    inputFields.style.display = "block";
    inputConfirmPass.style.display = "block";
    logText.style.display = "none";
    registerText.style.display = "block";
})


