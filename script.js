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

/* 3. Navbar - mobile & desktop flex
   ======================================================================
*/

document.querySelector('.nav_links').style.display = 'none';