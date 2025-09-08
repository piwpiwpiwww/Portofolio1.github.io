// Toggle & Responsive Navigation
const navSlide = () => {
  const burger = document.querySelector(".burger");
  const navLists = document.querySelector("nav");

  burger.addEventListener("click", () => {
    // Toggle nav list and burger class
    navLists.classList.toggle("nav-active");
    burger.classList.toggle("toggle-burger");
  });
};

navSlide();

// Clear form before unload
window.onbeforeunload = () => {
  for (const form of document.getElementsByTagName("form")) {
    form.reset();
  }
};

function validateForm() {
  var form = document.getElementsByClassName("contact-form");
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var text = document.getElementById("message").value;
  var popUpS = document.getElementById("pop-up-s");
  var popUpF = document.getElementById("pop-up-f");
  var spanS = document.getElementsByClassName("closePopUpS")[0];
  var spanF = document.getElementsByClassName("closePopUpF")[0];

  spanS.onclick = function () {
    popUpS.style.display = "none";
    document.body.style.overflow = "auto";
    Contact.reset();
  };
  spanF.onclick = function () {
    popUpF.style.display = "none";
    document.body.style.overflow = "auto";
  };

  if (name == "" || email == "" || message == "") {
    popUpF.style.display = "block";
    document.body.style.overflow = "hidden";
    return false;
  } else {
    popUpS.style.display = "block";
    document.body.style.overflow = "hidden";
    return false;
  }
}
