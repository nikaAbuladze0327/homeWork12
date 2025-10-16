let registerf = document.getElementById("register-form");
let passwLogo = document.getElementById("passwordSee");

registerf.addEventListener("submit", function (item) {
  item.preventDefault();
  let errorebi = {};

  let user = document.getElementById("username-text").value.trim();
  if (user === "") {
    errorebi.username = "username field is empty";
  }
  //
  let passw = document.getElementById("password-text").value.trim();
  if (passw === "") {
    errorebi.password = "password field is empty";
  }
  let passw1 = document.getElementById("password-repeat").value.trim();
  if (passw !== passw1) {
    errorebi.passwordR = "passwords dont match";
  }
  //

  let radio = false;
  this.querySelectorAll("gender-radio").forEach((elem) => {
    if (elem.checked) {
      radio = true;
    }
  });
  if (!radio) {
    errorebi.gender = "select a gender";
  }
  //;
  let check = document.getElementById("check").checked;
  if (!check) {
    errorebi.agree = "u shoud agree our terms and condicions";
  }
  //

  this.querySelectorAll(".error-text").forEach((element) => {
    element.innerHTML = "";
  });
  //
  //
  for (let i in errorebi) {
    let Etext = document.getElementById("error-" + i);
    if (Etext) {
      Etext.innerText = errorebi[i];
    }
  }
  if (Object.keys(errorebi).length === 0) {
    this.submit();
  }

  //
});
//password see func

//email funcion

let email = document.getElementById("emailText");
email.addEventListener("keyup", function () {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let emailError = document.getElementById("error-email");
  let emailValue = email.value;

  if (emailValue.match(emailRegex)) {
    emailError.innerText = "your email is valid";
    emailError.style.color = "blue";
  }
  if (emailValue === "") {
    emailError.innerHTML = "";
  } else {
    emailError.innerText = "your email is invalid";
    emailError.style.color = "red";
  }
});
