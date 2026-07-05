//selecting the form
const loginForm = document.getElementById("login-form");

//message paragraph
const message = document.getElementById("message")
const rawHtml = document.getElementById("rawHtml")
// let userEmail = " nekesa@gmail.com"
// let cleanEmail = userEmail.trim()
// console.log(cleanEmail);

//regular expression
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//Listens for the form submission
loginForm.addEventListener("submit", function(event){

     event.preventDefault()//stop page refresh
    // we are getting input values
     const inputName = document.getElementById("InputName").value.trim()
     const inputEmail = document.getElementById("InputEmail").value.trim()
     const vehicleNumber = document.getElementById("vehicleNumber").value.trim()
     const phoneNumber = document.getElementById("phoneNumber").value.trim()

// validation
    if(inputName === ""){
       
       message.textContent = "Customer name required";
       message.className = "text-danger"
       return;
    }

    if(inputEmail === ""){
        message.textContent = "Customer Email Required";
        message.className = "text-danger"
        return;
    }

    if(vehicleNumber === ""){
        message.textContent = "Vehicle Number Required";
        message.className = "text-danger";
        return;
    }

    if(phoneNumber === ""){
        message.textContent = "Phone Number Required";
        message.className = "text-danger";
        return;
    }

    if(!emailRegex.test(inputEmail)){
       message.textContent = "Enter valid email";
        message.className = "text-danger";
        return;  
    }
    // success
    message.textContent = "Customer registered Successfully!";
    message.className = "text-success";
     

})
