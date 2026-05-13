function validateRegister(){

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    let valid = true;

    if(name === ""){
        document.getElementById("nameError").innerHTML =
        "Name is required";
        valid = false;
    }
    else{
        document.getElementById("nameError").innerHTML = "";
    }

    if(email === ""){
        document.getElementById("emailError").innerHTML =
        "Email is required";
        valid = false;
    }
    else if(!email.includes("@")){
        document.getElementById("emailError").innerHTML =
        "Enter valid email";
        valid = false;
    }
    else{
        document.getElementById("emailError").innerHTML = "";
    }

    if(password.length < 6){
        document.getElementById("passwordError").innerHTML =
        "Password must contain minimum 6 characters";
        valid = false;
    }
    else{
        document.getElementById("passwordError").innerHTML = "";
    }

    if(confirmPassword !== password){
        document.getElementById("confirmError").innerHTML =
        "Passwords do not match";
        valid = false;
    }
    else{
        document.getElementById("confirmError").innerHTML = "";
    }

    if(valid){
        alert("Registration Successful");
    }

    return valid;
}

function validateLogin(){

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();

    let valid = true;

    // Demo Correct Credentials
    let correctEmail = "admin@gmail.com";
    let correctPassword = "admin123";

    // Email Empty Check
    if(email === ""){
        document.getElementById("loginEmailError").innerHTML =
        "Email is required";
        valid = false;
    }
    else{
        document.getElementById("loginEmailError").innerHTML = "";
    }

    // Password Empty Check
    if(password === ""){
        document.getElementById("loginPasswordError").innerHTML =
        "Password is required";
        valid = false;
    }
    else{
        document.getElementById("loginPasswordError").innerHTML = "";
    }

    // Login Validation
    if(valid){

        if(email === correctEmail && password === correctPassword){

            alert("Login Successful");
            return true;

        }
        else{

            alert("Invalid Email or Password");
            return false;

        }
    }

    return false;
}
