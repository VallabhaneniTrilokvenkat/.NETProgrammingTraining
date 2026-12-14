
let loginStatus = sessionStorage.getItem("loggedIn");

if (loginStatus !== "true") {

    window.location.href = "login.html";

} else {

    let user = JSON.parse(localStorage.getItem("user"));

    if (user === null) {
        sessionStorage.removeItem("loggedIn");
        window.location.href = "login.html";
    } else {
        document.getElementById("welcome").innerHTML =
            "Hello, " + user.name;
    }

}

function logout() {

    sessionStorage.removeItem("loggedIn");

    window.location.href = "login.html";

}
