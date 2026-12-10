var form = document.getElementById("simple-contact-form");
var note = document.getElementById("form-note");

if (form && note) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var nameVal = document.getElementById("c-name").value;
    note.textContent = "Preview ready for " + nameVal + " (demo form only, nothing is sent).";
  });
}
