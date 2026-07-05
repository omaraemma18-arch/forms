// const vehicleRegisterButton = document.getElementById("vehicleBtn");
// const customerRegisterButton = document.getElementById("customerBtn");

const form = document.getElementById("customerForm")


// vehicleRegisterButton.addEventListener("click",function(){
//     alert("Vehicle Registered")
// });

// customerRegisterButton.addEventListener("click",function(){
//     alert("Customer Registered")
// });

// input.addEventListener("input", function(){
//     console.log(input.value)
// })

form.addEventListener("submit", function(event){
    event.preventDefault();//Its for preventing the browser from reloading the page
    // const input = document.getElementById("customerName");
    alert("Customer registered")
})