"use strict";

const menuEl = document.querySelector(".menu");
const hamburgerMenu = document.querySelector("#hamburger-menu");
const closeMenu = document.querySelector("#close-menu");

hamburgerMenu.addEventListener("click", function () {
    menuEl.classList.toggle("open");
})

closeMenu.addEventListener("click", function () {
    menuEl.classList.remove("open");
})