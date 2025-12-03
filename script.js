//java code for home page and consol browser

//welcome message in home page
window.onload = function () {
    alert("Welcome to Joy Events");

};

//variables and datatype
var company = "Joy Events";
year = 2020;
haveoccasion = true;
console.log("The company" + " " + company + " " + "it was established in year" + " " + year +
    " " + "if you want a special ocassion" + " " + haveoccasion + "" +
    " " + "we are pleased to share your events and make it special"
);

//array
var eventtype = ["Graduation", "Birthday", "Wedding", "Company event"];
for (var i = 0; i < eventtype.length; i++) {
    console.log("what is your event ?" + " " + eventtype[i]);
};



//loops
for (var i = 1; i <= 10; i++) {
    console.log(i + "");
};

//background color to homepage
function changecolor() {
    document.body.style.backgroundColor = "white";
};

