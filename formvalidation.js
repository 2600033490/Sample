function validateForm() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;

    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("result").innerHTML = "";

    let valid = true;

    // Username validation
    let userPattern = /^[A-Za-z][A-Za-z0-9_.]{7,}$/;

    if (!userPattern.test(username)) {
        document.getElementById("userError").innerHTML =
            "Username must start with a letter and have minimum 8 characters";
        valid = false;
    }

    // Password validation
    let passPattern = /^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;

    if (!passPattern.test(password)) {
        document.getElementById("passError").innerHTML =
            "Password must contain at least 1 alphabet, 1 number, 1 special character and minimum 8 characters";
        valid = false;
    }

    // Email validation
    let emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*(\.[A-Za-z]{2,})$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML =
            "Please enter a valid email address";
        valid = false;
    }

    // Final result
    if (valid) {
        document.getElementById("result").innerHTML =
            "Registration Successful!";
        document.getElementById("result").className = "success";
    }

    return valid;
}