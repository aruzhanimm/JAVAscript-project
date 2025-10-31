
$(document).ready(function() {
    console.log("jQuery is ready!");

    // Task 1: Selectors & CSS
    $('#change-content').click(function() {
        $("#demo-id").text("Changed by ID selector");
        $(".demo-class").html("<strong>Changed by class selector</strong>");
        $("p").last().text("Changed by tag selector");
    });

    $("#change-style").click(function() {
        $("#demo-id").css({
            "color": "#ba55d3",
            "font-weight": "bold",
            "background-color": "rgba(186, 85, 211, 0.2)"
        });
    });

    // Task 2: Visibility Methods
    $("#hide-btn").click(function() {
        $("#visibility-paragraph").hide(500);
    });

    $("#show-btn").click(function() {
        $("#visibility-paragraph").show(500);
    });

    $("#toggle-btn").click(function() {
        $("#visibility-paragraph").toggle(500);
    });

    // Task 3: Fade Methods
    $("#fade-out").click(function() {
        $("#fade-image").fadeOut(1000);
    });

    $("#fade-in").click(function() {
        $("#fade-image").fadeIn(1000);
    });

    $("#fade-toggle").click(function() {
        $("#fade-image").fadeToggle(1000);
    });

    // Task 4: Slide Methods
    $("#slide-toggle").click(function() {
        $("#slide-panel").slideToggle(500);
    });

    // Task 5: Add & Remove

let itemCount = 3;

$("#prepend-item").click(function() {
    $("#item-list").prepend(`<li> New Item ${itemCount} </li>`);
    itemCount++;
});


$("#append-item").click(function() {
    $("#item-list").append(`<li>New Item ${itemCount} </li>`);
    itemCount++;
});


$("#remove-item").click(function() {
    $("#item-list li:last-child").remove();
    if (itemCount > 3) itemCount--;
});


$("#remove-first").click(function() {
    $("#item-list li:first-child").remove();
    if (itemCount > 3) itemCount--;
});


    // Task 6: Modifying Attributes
let currentImage = 1;
$("#change-image").click(function() {
    if (currentImage === 1) {
        $("#attr-image")
            .attr("src", "https://kaifolog.ru/uploads/posts/2020-06/1592383368_002.jpg")
            .attr("alt", "Cute Cat");
        $("#change-image").text("Change to another Cat");
        $(this).closest(".demo-item").find(".status code").text("Cat").css("color", "#ba55d3");
        currentImage = 2;
    } else {
        $("#attr-image")
            .attr("src", "https://i.pinimg.com/236x/c8/cc/24/c8cc24bba37a25c009647b8875aae0e3.jpg")
            .attr("alt", "Beautiful Cat");
        $("#change-image").text("Change to Cat");
        $(this).closest(".demo-item").find(".status code").text("Cat2").css("color", "#6a0dad");
        currentImage = 1;
    }
});

let currentLink = 1;
$("#change-link").click(function() {
    if (currentLink === 1) {
        $("#attr-link")
            .attr("href", "https://jquery.com")
            .text("Visit jQuery.com");
        $("#change-link").text("Change to Example.com");
        $(this).closest(".demo-item").find(".status code").text("jquery.com").css("color", "#ba55d3");
        currentLink = 2;
    } else {
        $("#attr-link")
            .attr("href", "https://example.com")
            .text("Visit Example.com");
        $("#change-link").text("Change to jQuery.com");
        $(this).closest(".demo-item").find(".status code").text("example.com").css("color", "#6a0dad");
        currentLink = 1;
    }
});

$("#attr-image").on("error", function() {
    console.log("ERROR");
    $(this).attr("src", "https://via.placeholder.com/300x200/ff0000/FFFFFF?text=Error+Loading+Image");
    $(".status code").first().text("Error").css("color", "red");
});

    // Task 7: Form Interaction
    $("#name").on("input", function() {
        $("#name-output").text($(this).val());
    });

    $("#email").on("input", function() {
        $("#email-output").text($(this).val());
    });

    // Task 8: Basic Animation
    $("#animate-box").click(function() {
        $("#animated-box").animate({
            width: "200px",
            height: "200px",
            marginLeft: "100px"
        }, 1000);
    });

    // Task 9: Sequential Animations
    $("#sequential-animate").click(function() {
        $("#sequential-box")
            .animate({left: "200px"}, 800)
            .animate({top: "100px"}, 800)
            .animate({width: "50px", height: "50px"}, 800)
            .animate({left: "0", top: "0", width: "100px", height: "100px"}, 800);
    });

    // Task 10: Combined Animation
    $("#combined-animate").click(function() {
        $("#combined-box").animate({
            opacity: 0.5,
            width: "200px",
            height: "200px",
            marginLeft: "150px"
        }, 1500);
    });

    // Mini Project: Image Gallery

$(".gallery-thumbs img").click(function() {
    const newSrc = $(this).attr('src');
    const $mainImage = $("#main-image");

    // Fade out → change image → fade in
    $mainImage.fadeOut(300, function() {

        $(this).attr("src", newSrc);


        $(this).fadeIn(300);

        $(this).css({
            'transform': 'scale(1.05)',
            'transition': 'transform 0.3s ease'
        });


        setTimeout(() => {
            $(this).css('transform', 'scale(1)');
        }, 300);
    });

    $(".gallery-thumbs img").removeClass("active");
    $(this).addClass("active");

    $(".gallery-thumbs img").not(this).fadeTo(200, 0.6);
    $(this).fadeTo(200, 1);
});
});