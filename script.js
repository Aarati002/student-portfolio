
// WAIT FOR HTML TO LOAD
document.addEventListener("DOMContentLoaded", function () {

    // SELECT NAVIGATION LINKS
    const navLinks = document.querySelectorAll("nav a");

    // CLOSE MOBILE MENU AFTER CLICKING A LINK
    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            document.querySelector("nav").classList.remove("active");

        });

    });


    // CHANGE HEADER STYLE WHEN SCROLLING
    const header = document.querySelector("header");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {
            header.style.boxShadow = "0 3px 12px #00000025";
        } else {
            header.style.boxShadow = "none";
        }

    });


    // AUTOMATIC FOOTER YEAR
    const footer = document.querySelector("footer");

    if (footer) {
        footer.innerHTML =
            "<p>© " + new Date().getFullYear() +
            " My Student Portfolio. All Rights Reserved.</p>";
    }


    // WELCOME MESSAGE
    console.log("Welcome to My Student Portfolio!");

});
