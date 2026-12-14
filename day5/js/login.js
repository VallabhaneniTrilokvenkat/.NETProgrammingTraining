
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    let user = JSON.parse(localStorage.getItem("user"));

    if (user === null) {
        message.innerHTML = "Please register first";
        return;
    }

    if (email === user.email && password === user.password) {

        sessionStorage.setItem("loggedIn", "true");

        window.location.href = "home.html";

    } else {

        message.innerHTML = "Invalid email or password";

    }

});
