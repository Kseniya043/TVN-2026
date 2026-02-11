document.addEventListener('DOMContentLoaded', function () {
    let burger = document.getElementById('show-burger')
    let elementNavigationHeader = document.querySelector('.header_top-nav');
    let elementMobileMenu = document.querySelector('.header_menu');
    burger.onclick = function () {
        if (elementNavigationHeader.classList.contains("header_top-nav-active")) {
            elementNavigationHeader.classList.remove("header_top-nav-active");
        } else {
            elementNavigationHeader.classList.add("header_top-nav-active")
        }

        if (elementMobileMenu.classList.contains("header_menu-active")) {
            elementMobileMenu.classList.remove("header_menu-active");
        } else {
            elementMobileMenu.classList.add("header_menu-active")
        }

        if (burger.classList.contains("active")) {
            burger.classList.remove("active");
        } else {
            burger.classList.add("active")
        }
        console.log(burger)
    }
})
	