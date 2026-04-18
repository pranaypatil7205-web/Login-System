let isLogin = true;

function toggle() {
isLogin = !isLogin;
document.getElementById("title").innerText = isLogin ? "Login" : "Signup";
document.querySelector("button").innerText = isLogin ? "Login" : "Signup";
document.querySelector(".toggle").innerText = isLogin
? "Don't have an account? Signup"
: "Already have an account? Login";
}

function handle() {
let username = document.getElementById("username").value;
let password = document.getElementById("password").value;
let msg = document.getElementById("message");

if (username === "" || password === "") {
msg.innerText = "Please fill all fields";
return;
}

let stored = JSON.parse(localStorage.getItem("user"));

if (isLogin) {
if (stored && stored.username === username && stored.password === password) {
msg.innerText = "Login Successful ✅";
} else {
msg.innerText = "Invalid Credentials ❌";
}
} else {
localStorage.setItem("user", JSON.stringify({ username, password }));
msg.innerText = "Signup Successful 🎉";
}
}
