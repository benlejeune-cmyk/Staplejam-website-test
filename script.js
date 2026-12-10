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

const keyInput = document.getElementById('web3forms-key');
if (keyInput) {
  keyInput.value = import.meta.env.VITE_WEB3FORMS_KEY;
}