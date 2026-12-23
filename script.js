document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let phone = document.getElementById("phone").value;
    let gender = document.getElementById("gender").value;
    let dob = document.getElementById("dob").value;

    let message = document.getElementById("message");

    if (name === "" || email === "" || password === "" ||
        phone === "" || gender === "" || dob === "") {

        message.innerHTML = "Please fill all the fields";
        message.style.color = "red";

    }
    else if (password.length < 8) {

        message.innerHTML = "Password must contain at least 8 characters";
        message.style.color = "red";

    }
    else if (!/^\d{10}$/.test(phone)) {

        message.innerHTML = "Enter a valid 10-digit phone number";
        message.style.color = "red";

    }
    else {

        message.innerHTML = "Registration Successful!";
        message.style.color = "green";

        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Phone:", phone);
        console.log("Gender:", gender);
        console.log("DOB:", dob);

        document.getElementById("registrationForm").reset();
    }

});