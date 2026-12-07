function validateLogin() {
    const username = document.querySelector('input[type="text"]').value;
    const password = document.querySelector('input[type="password"]').value;
    const message = document.getElementById('message');

    if (username === "student" && password === "password") {
        message.textContent = "Login successful!";
        message.style.color = "green";
        return true;
    } else {
        message.textContent = "Invalid username or password.";
        message.style.color = "red";
        return false;
    }
}