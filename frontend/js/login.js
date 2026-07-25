 const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

// ================= PASSWORD SHOW/HIDE =================

const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        this.classList.remove("fa-eye");
        this.classList.add("fa-eye-slash");

    } else {

        password.type = "password";
        this.classList.remove("fa-eye-slash");
        this.classList.add("fa-eye");

    }

});

// ================= LOGIN =================

loginForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    try {

      const response = await fetch("https://agrico-hub-backend.onrender.com/api/users/login", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                email: email.value,
                password: password.value

            })

        });

        const data = await response.json();

        if (!response.ok) {

            alert(data.message);
            return;

        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data));

        alert("Login Successful");

        window.location.href = "index.html";

    } catch (error) {

        console.log(error);

        alert("Server Error");

    }

});