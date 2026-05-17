function validateForm(){

    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;

    if(!email.includes("@")){

        alert("Enter valid email");

        return false;
    }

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
document.getElementById("email").addEventListener("keyup",checkEmail);

function checkEmail(){

    let email = document.getElementById("email").value;

    let msg = document.getElementById("emailMsg");

    msg.style.fontWeight = "bold";

    if(email === "test@gmail.com"){

        msg.innerHTML = "Email already exists";

        msg.style.color = "red";
    }

    else{

        msg.innerHTML = "Email available";

        msg.style.color = "green";
    }
}