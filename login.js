document
.getElementById("loginForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const storedUser =
        JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        alert("No account found. Please register first.");
        return;
    }

    if (
        email === storedUser.email &&
        password === storedUser.password
    ) {

        alert("Login Successful!");

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        localStorage.setItem(
            "currentUserName",
            storedUser.name
        );

        localStorage.setItem(
            "currentUserEmail",
            storedUser.email
        );

        window.location.href = "main.html";

    } else {

        alert("Invalid Email or Password");

    }

});