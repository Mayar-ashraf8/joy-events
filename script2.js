// java script for sing up  page

//Conditions(if else) in sign up
var age = prompt("Enter your age");
if (age >= 18) {
    alert("You are eligbile to sign up");
} else {
    alert("You must be at least 18 years old to sign up ");
};

//form validation in sign up page
function emailform() {
    var myema = document.getElementById("ema").value;
    if (myema === "") {
        alert("Please enter your Email");
        return false;
    }
    return true;
};
