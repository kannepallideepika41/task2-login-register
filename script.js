function validateForm(){

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;

    if(password.length < 6){

        alert("Password must be at least 6 characters");

        return false;
    }

    if(password !== confirmPassword){

        alert("Passwords do not match");

        return false;
    }

    alert("Registration Successful");

    return true;
}

function togglePassword(){

    let password = document.getElementById("password");

    if(password.type === "password"){

        password.type = "text";
    }

    else{

        password.type = "password";
    }
}