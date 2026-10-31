var $zone = $(".boy-hover-zone");
var $start = $(".start-btn");
var transitionSound = new Audio("./assets/audio/transition.mp3");

function isInside($el, target) {
    return target && $el.has(target).add($el.filter(target)).length > 0;
}

$zone.on("mouseenter", function () {
    $("body").addClass("is-shrug");
}).on("mouseleave", function (e) {
    if (isInside($start, e.relatedTarget) || $("body").hasClass("is-exiting")) {
        return;
    }
    $("body").removeClass("is-shrug");
});

$start.on("mouseenter", function () {
    $("body").addClass("is-shrug");
}).on("mouseleave", function (e) {
    if (isInside($zone, e.relatedTarget) || $("body").hasClass("is-exiting")) {
        return;
    }
    $("body").removeClass("is-shrug");
});

/* Start: shrink the boy and the oval and suck them down, then open the next page.
   The flag tells situations.html to play its entrance animation. */
$start.on("click", function (e) {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) {
        return;
    }
    e.preventDefault();
    var href = $start.attr("href");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.location.href = href;
        return;
    }
    sessionStorage.setItem("enter", "1");
    transitionSound.currentTime = 0;
    transitionSound.play().catch(function () {});
    $("body").addClass("is-shrug is-exiting");
    setTimeout(function () {
        window.location.href = href;
    }, 950);
});

/* coming back with the browser's back button: undo the exit state */
window.addEventListener("pageshow", function (e) {
    if (e.persisted) {
        $("body").removeClass("is-exiting");
    }
});
