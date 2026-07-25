function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    localStorage.removeItem("order");

    alert("Logged Out Successfully");

    window.location.href = "login.html";

}