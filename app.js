// Yahan "2015" ki jagah aap koi bhi password rakh sakti hain
const SECRET_PASSCODE = "2015"; 

function checkPasscode() {
    const userInput = document.getElementById("passcode-input").value;
    const errorMsg = document.getElementById("error-msg");

    if (userInput === SECRET_PASSCODE) {
        document.getElementById("lock-screen").classList.add("hidden");
        document.getElementById("main-content").classList.remove("hidden");
    } else {
        errorMsg.innerText = "Wrong passcode! Try again princess ❌";
    }
}

function cutCake() {
    const cake = document.getElementById("cake");
    const wishMsg = document.getElementById("wish-msg");

    cake.innerText = "🍰✨"; 
    wishMsg.classList.remove("hidden");
}