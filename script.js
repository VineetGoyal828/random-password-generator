const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertContainerEl = document.querySelector(".alert-container");

btnEl.addEventListener("click", () => {
    createPassword();
});

copyIconEl.addEventListener("click", () => {
    copyPassword();
});

function createPassword() {

    const chars =
        "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const passwordLength = 14;

    let password = "";

    for (let i = 0; i < passwordLength; i++) {

        const randomNumber = Math.floor(Math.random() * chars.length);

        password += chars.substring(randomNumber, randomNumber + 1);
    }

    inputEl.value = password;
}

function copyPassword() {

    if(inputEl.value === ""){
    return alert("Generate Password First"); 
} 

    inputEl.select();
    inputEl.setSelectionRange(0, 99999);

    document.execCommand("copy");

    alertContainerEl.classList.add("active");

    setTimeout(() => {
        alertContainerEl.classList.remove("active");
    }, 2000);
} 

