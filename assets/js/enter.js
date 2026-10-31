/* Runs in <head>, before the first paint, so the entrance animation starts from its
   first frame instead of flashing the finished layout first.
   index.html sets the "enter" flag when Start is clicked; it is consumed here, so tab
   switches, reloads and direct visits do not animate. */
window.isEntering = false;

try {
    if (sessionStorage.getItem("enter")) {
        sessionStorage.removeItem("enter");
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.isEntering = true;
            document.documentElement.classList.add("is-entering");
        }
    }
} catch (error) {
    /* storage unavailable: just show the page without the animation */
}
