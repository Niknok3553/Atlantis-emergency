/**************************** form *****************/
if (document.getElementById("tilmeldbtn")) {
  document.getElementById("tilmeldbtn").addEventListener("click", function () {
    let navn = document.getElementById("navn").value;
    let email = document.getElementById("email").value;
    let land = document.getElementById("land").value;

    let navnFejl = document.querySelector(".navn-fejl");
    let emailFejl = document.querySelector(".email-fejl");
    let landFejl = document.querySelector(".land-fejl");
    let popup = document.getElementById("popup");

    let fejl = false;

    if (navn === "") {
      navnFejl.style.display = "block";
      fejl = true;
    } else {
      navnFejl.style.display = "none";
    }

    if (email === "") {
      emailFejl.style.display = "block";
      fejl = true;
    } else {
      emailFejl.style.display = "none";
    }

    if (land === "") {
      landFejl.style.display = "block";
      fejl = true;
    } else {
      landFejl.style.display = "none";
    }

    if (!fejl) {
      document.getElementById("signupForm").reset();
      popup.style.display = "block";
    } else {
      popup.style.display = "none";
    }
  });
}

/************************** info box ***********************/

if (document.getElementById("hex1")) {
  const hex1 = document.getElementById("hex1");
  const hex2 = document.getElementById("hex2");

  hex1.addEventListener("click", function () {
    document.getElementById("info-text").textContent =
      "Atlantis-borgerne kan trække vejret under vandet.";
  });

  hex2.addEventListener("click", function () {
    document.getElementById("info-text").textContent =
      "Atlantis-borgerne er faktisk rigtig venlige.";
  });
}

/****************** dark mode **************************/
const button = document.getElementById("darkmodebtn");

button.addEventListener("click", () => {
  document.body.classList.toggle("darkmode");

  if (document.body.classList.contains("darkmode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("darkmode");
}
