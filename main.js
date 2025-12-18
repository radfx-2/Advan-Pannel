const asideMenu = document.querySelector("aside");
const menuBtn = document.querySelector("#menu-btn");
const closeBtn = document.querySelector("#close-btn");
const theme_toggler = document.querySelector(".theme-toggler")


menuBtn.addEventListener("click" , () => {
    asideMenu.style.display = "block";
})

closeBtn.addEventListener("click" , () => {
    asideMenu.style.display = "none";

})

theme_toggler.addEventListener("click", () => {
    document.body.classList.toggle("dark-them-var")

    theme_toggler.querySelector("span:nth-child(1)").classList.toggle("active")
    theme_toggler.querySelector("span:nth-child(2)").classList.toggle("active")
})