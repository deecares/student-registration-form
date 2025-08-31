document.getElementById("regForm").addEventListener("submit", function(event) {
  let name = document.querySelector("input[name='fullname']").value;
  let email = document.querySelector("input[name='email']").value;
  let password = document.querySelector("input[name='password']").value;
  let age = document.querySelector("input[name='age']").value;

  if (name === "" || name.length < 3) {
    alert("Enter a valid name (min 3 letters)");
    event.preventDefault();
  } else if (!email.includes("@")) {
    alert("Enter a valid email");
    event.preventDefault();
  } else if (password.length < 6) {
    alert("Password should be at least 6 characters");
    event.preventDefault();
  } else if (age < 10 || age > 100) {
    alert("Age should be between 10 and 100");
    event.preventDefault();
  }
});
