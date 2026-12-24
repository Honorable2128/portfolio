const btnEl = document.querySelector(".menu-btn")
const asideEl = document.querySelector("aside")
const asideList = document.querySelectorAll("aside a")

const print = console.log

btnEl.addEventListener("click", ()=>{
    asideEl.classList.toggle("top")
})

asideList.forEach((link) => {
  link.addEventListener("click", () => {
    asideEl.classList.remove("top");
  });
});