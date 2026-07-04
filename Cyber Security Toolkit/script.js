/* ==========================================
   CYBER SECURITY TOOLKIT
   script.js - Part 1
========================================== */

// ================================
// Select Elements
// ================================

const passwordInput = document.getElementById("password");
const result = document.getElementById("result");
const bar = document.getElementById("bar");

const generatedPassword =
document.getElementById("generatedPassword");

const showPassword =
document.getElementById("showPassword");

const themeBtn =
document.getElementById("themeBtn");

// ====================================
// LIVE PASSWORD STRENGTH CHECKER
// ====================================

passwordInput.addEventListener("input", checkStrength);

function checkStrength(){

let password = passwordInput.value;

let score = 0;

if(password.length >= 8){

score++;

}

if(/[A-Z]/.test(password)){

score++;

}

if(/[a-z]/.test(password)){

score++;

}

if(/[0-9]/.test(password)){

score++;

}

if(/[^A-Za-z0-9]/.test(password)){

score++;

}

if(password.length===0){

bar.style.width="0%";

result.innerHTML="";

return;

}

// Weak

if(score<=2){

bar.style.width="30%";

bar.style.background="red";

result.innerHTML="❌ Weak Password";

result.style.color="red";

}

// Medium

else if(score<=4){

bar.style.width="70%";

bar.style.background="orange";

result.innerHTML="⚠ Medium Password";

result.style.color="orange";

}

// Strong

else{

bar.style.width="100%";

bar.style.background="limegreen";

result.innerHTML="✅ Strong Password";

result.style.color="lime";

}

}

// ====================================
// SHOW / HIDE PASSWORD
// ====================================

showPassword.addEventListener("click",()=>{

if(passwordInput.type==="password"){

passwordInput.type="text";

showPassword.innerHTML="🙈";

}

else{

passwordInput.type="password";

showPassword.innerHTML="👁";

}

});

// ====================================
// PASSWORD GENERATOR
// ====================================

function generatePassword(){

const chars=

"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!?";

let password="";

for(let i=0;i<14;i++){

password += chars.charAt(

Math.floor(Math.random()*chars.length)

);

}

generatedPassword.value=password;

}

// ====================================
// COPY PASSWORD
// ====================================

function copyPassword(){

if(generatedPassword.value===""){

alert("Generate Password First!");

return;

}

navigator.clipboard.writeText(

generatedPassword.value

);

alert("Password Copied Successfully!");

}/* ==========================================
   URL SAFETY CHECKER
========================================== */

function checkURL(){

const url =
document.getElementById("urlInput").value.trim();

const output =
document.getElementById("urlResult");

if(url===""){

output.innerHTML="❌ Please enter a website URL.";

output.style.color="red";

return;

}

// Basic URL Validation
const urlPattern=/^(https?:\/\/)[^\s/$.?#].[^\s]*$/i;

if(!urlPattern.test(url)){

output.innerHTML="❌ Invalid URL Format";

output.style.color="red";

return;

}

// Check HTTPS

if(url.startsWith("https://")){

output.innerHTML="✅ Secure Website (HTTPS Detected)";

output.style.color="lime";

}
else{

output.innerHTML="⚠ Warning! Website uses HTTP.";

output.style.color="orange";

}

// Check Suspicious Keywords

const suspiciousWords=[

"login",

"verify",

"update",

"secure",

"bank",

"free",

"gift",

"bonus",

"paypal",

"wallet"

];

const lowerURL=url.toLowerCase();

let found=false;

for(let word of suspiciousWords){

if(lowerURL.includes(word)){

found=true;

break;

}

}

if(found){

output.innerHTML +=
"<br><span style='color:yellow'>⚠ Suspicious keyword detected.</span>";

}

}

/* ==========================================
   PHISHING DETECTOR
========================================== */

function detectPhishing(){

const message=
document.getElementById("message").value.toLowerCase();

const output=
document.getElementById("phishingResult");

if(message===""){

output.innerHTML="❌ Please paste a message.";

output.style.color="red";

return;

}

const phishingWords=[

"click here",

"verify",

"otp",

"urgent",

"winner",

"gift",

"bank",

"account suspended",

"password",

"credit card",

"limited time",

"claim reward",

"login now",

"free money"

];

let score=0;

phishingWords.forEach(word=>{

if(message.includes(word)){

score++;

}

});

if(score===0){

output.innerHTML="✅ No phishing keywords detected.";

output.style.color="lime";

}
else if(score<=2){

output.innerHTML="⚠ Medium Risk ("+score+" suspicious keyword found)";

output.style.color="orange";

}
else{

output.innerHTML="🚨 High Risk! Possible Phishing Message.";

output.style.color="red";

}

}

/* ==========================================
   COMMON PASSWORD DETECTOR
========================================== */

function checkCommonPassword(){

const password=
document.getElementById("commonPassword").value;

const output=
document.getElementById("commonResult");

const commonPasswords=[

"123456",

"123456789",

"password",

"password123",

"admin",

"admin123",

"qwerty",

"welcome",

"abc123",

"letmein",

"india123",

"111111",

"000000"

];

if(password===""){

output.innerHTML="❌ Enter a password.";

output.style.color="red";

return;

}

if(commonPasswords.includes(password.toLowerCase())){

output.innerHTML="❌ Very Common Password! Choose a stronger one.";

output.style.color="red";

}
else{

output.innerHTML="✅ Good! This password is not in the common password list.";

output.style.color="lime";

}

}/* ==========================================
   DARK / LIGHT MODE
========================================== */

// Load saved theme
window.addEventListener("load", () => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {

        document.body.classList.add("light");
        themeBtn.innerHTML = "☀️ Light Mode";

    } else {

        document.body.classList.remove("light");
        themeBtn.innerHTML = "🌙 Dark Mode";

    }

});

// Theme Toggle

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        localStorage.setItem("theme", "light");
        themeBtn.innerHTML = "☀️ Light Mode";

    } else {

        localStorage.setItem("theme", "dark");
        themeBtn.innerHTML = "🌙 Dark Mode";

    }

});

/* ==========================================
   AUTO CLEAR RESULT AFTER 5 SECONDS
========================================== */

function clearMessage(id) {

    setTimeout(() => {

        const element = document.getElementById(id);

        if (element) {

            element.innerHTML = "";

        }

    }, 5000);

}

/* ==========================================
   ENTER KEY SUPPORT
========================================== */

document.getElementById("password")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        checkStrength();

    }

});

document.getElementById("urlInput")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        checkURL();

        clearMessage("urlResult");

    }

});

document.getElementById("commonPassword")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        checkCommonPassword();

        clearMessage("commonResult");

    }

});

/* ==========================================
   BUTTON HOVER SOUND (Optional)
========================================== */

const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transition = "0.3s";

    });

});

/* ==========================================
   PAGE LOADER EFFECT
========================================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "opacity 0.8s";
        document.body.style.opacity = "1";

    }, 200);

});

/* ==========================================
   SECURITY TIP IN CONSOLE
========================================== */

console.log("🔒 Cyber Security Toolkit Loaded Successfully!");
console.log("💡 Always use strong passwords and enable 2FA.");/* ==========================================
   SCRIPT.JS - PART 4 (FINAL)
========================================== */

// ==========================================
// AUTO FOCUS PASSWORD FIELD
// ==========================================

window.addEventListener("DOMContentLoaded", () => {

    if(passwordInput){

        passwordInput.focus();

    }

});

// ==========================================
// CLEAR GENERATED PASSWORD
// ==========================================

function clearGeneratedPassword(){

    generatedPassword.value="";

}

// ==========================================
// RESET PASSWORD STRENGTH
// ==========================================

function resetStrength(){

    bar.style.width="0%";

    result.innerHTML="";

}

// ==========================================
// RESET ALL INPUTS
// ==========================================

function resetToolkit(){

    // Password Checker
    passwordInput.value="";
    resetStrength();

    // Password Generator
    generatedPassword.value="";

    // URL Checker
    document.getElementById("urlInput").value="";
    document.getElementById("urlResult").innerHTML="";

    // Phishing Detector
    document.getElementById("message").value="";
    document.getElementById("phishingResult").innerHTML="";

    // Common Password
    document.getElementById("commonPassword").value="";
    document.getElementById("commonResult").innerHTML="";

}

// ==========================================
// COPY USING CTRL + C
// ==========================================

generatedPassword.addEventListener("click",()=>{

    generatedPassword.select();

});

// ==========================================
// SMALL SECURITY NOTIFICATION
// ==========================================

setTimeout(()=>{

console.log("🔐 Tip: Never reuse the same password.");

},3000);

// ==========================================
// RANDOM SECURITY TIPS
// ==========================================

const tips=[

"Use passwords with at least 12 characters.",

"Enable Two-Factor Authentication (2FA).",

"Never share your OTP with anyone.",

"Keep your browser updated.",

"Avoid clicking unknown email links.",

"Use HTTPS websites only.",

"Install trusted antivirus software.",

"Backup important files regularly."

];

function showRandomTip(){

const randomTip=tips[Math.floor(Math.random()*tips.length)];

console.log("💡 Security Tip : "+randomTip);

}

showRandomTip();

// ==========================================
// TOOLKIT LOADED
// ==========================================

console.log("====================================");

console.log(" Cyber Security Toolkit Ready ");

console.log(" HTML + CSS + JavaScript ");

console.log("====================================");