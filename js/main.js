document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navDrawer = document.getElementById('navDrawer');
    const closeNav = document.getElementById('closeNav');

    hamburger.addEventListener('click', function() {
        navDrawer.classList.add('open');
    });

    closeNav.addEventListener('click', function() {
        navDrawer.classList.remove('open');
    });

    // Close nav when clicking outside
    document.addEventListener('click', function(e) {
        if (!navDrawer.contains(e.target) && !hamburger.contains(e.target)) {
            navDrawer.classList.remove('open');
        }
    });
});
