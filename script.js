
$(function () {

    // Display current year
    $("#year").text(new Date().getFullYear());

    // Mobile navigation menu
    $(".menu-toggle").on("click", function () {
        $(".nav-links").toggleClass("open");
    });

    // Print resume
    $("#printBtn").on("click", function () {
        window.print();
    });

});
