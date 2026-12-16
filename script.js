/*jslint browser */
(function () {
    "use strict";
    const burger = document.querySelector(".burger");
    const menu = document.querySelector(".menu");
    const slides = document.querySelectorAll(".slide");
    const count = document.querySelector(".count");
    const form = document.querySelector("form");
    const button = form.querySelector("button");
    const status = form.querySelector(".status");
    let current = 0;

    function show(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach(function (slide, number) {
            slide.classList.toggle("active", number === current);
        });
        count.textContent = (current + 1) + " / " + slides.length;
    }

    function toggleMenu() {
        const open = menu.classList.toggle("open");
        burger.setAttribute("aria-expanded", String(open));
    }

    document.documentElement.classList.add("js");
    show(0);
    burger.addEventListener("click", toggleMenu);
    menu.addEventListener("click", function (event) {
        if (event.target.closest("a") && menu.classList.contains("open")) {
            toggleMenu();
        }
    });
    document.querySelectorAll("[data-step]").forEach(function (arrow) {
        arrow.addEventListener("click", function () {
            show(current + Number(arrow.dataset.step));
        });
    });
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        button.disabled = true;
        status.textContent = "Отправляем…";
        fetch(form.action, {
            body: new FormData(form),
            headers: {"Accept": "application/json"},
            method: "POST"
        }).then(function (response) {
            if (!response.ok) {
                throw new Error(String(response.status));
            }
            form.reset();
            status.textContent = "Спасибо! Заявка отправлена.";
        }).catch(function () {
            status.textContent = "Ошибка. Отправьте форму ещё раз.";
        }).finally(function () {
            button.disabled = false;
        });
    });
}());
