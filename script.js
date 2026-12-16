/* 1. Navbar - zwarte onderlijning
   ======================================================================
*/
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 10) 
    {
        navbar.classList.add("scrolled");
    } 
    else 
        {
        navbar.classList.remove("scrolled");
    }
});

/* 2. Databank e-mail
   ======================================================================
*/
const keyInput = document.getElementById('web3forms-key');
if (keyInput) {
  keyInput.value = import.meta.env.VITE_WEB3FORMS_KEY;
}

/* 4. Accordion
   ======================================================================
*/

var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;

    if (panel.style.display === "block") 
    {
      panel.style.display = "none";
    } 
    else 
    {
      panel.style.display = "block";
    }

    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}

