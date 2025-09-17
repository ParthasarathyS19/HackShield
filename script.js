 document.getElementById("registration-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = e.target.name.value;
  alert("✅ Thank you " + name + "! Your HackShield registration is received.");
});