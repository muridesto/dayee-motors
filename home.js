window.addEventListener("load", function () {
  alert("Welcome to Dayee Motors!");
});

function checkServiceNeed() {
  var need = prompt("What do you need help with? (e.g. automotive oil, engine check, spare parts, diesel)");
  var output = document.getElementById("service-output");

  if (need && need.trim() !== "") {
    output.textContent = "You entered: " + need + ". Please check the Services or Contact page for more info.";
  } else {
    output.textContent = "No service entered.";
  }
}
