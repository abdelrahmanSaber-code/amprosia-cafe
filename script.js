/* =====================================================================
   CAFE AMBROSIA — SCRIPT
   Two independent features live in this file:
     1. Menu category filtering (the All / Coffee / Lattes / Tea /
        Pastries / Bites tabs above the menu grid)
     2. Scroll-reveal animation (fades/rises elements into view as
        the visitor scrolls down the page)
     3. The private-events contact form's submit handler
   Each is wrapped in its own block below with a comment explaining
   what it does and which HTML elements it targets.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. MENU CATEGORY FILTER
   Targets: .menu-tab buttons (data-filter="all|coffee|lattes|tea|
   pastries|bites") and .menu-item cards (data-category="...").
   Clicking a tab shows only the menu items whose data-category
   matches (or all items, if "all" is selected) and toggles which
   tab looks "active".
   --------------------------------------------------------------------- */
(function setupMenuFilter() {
  const tabs = document.querySelectorAll('.menu-tab');
  const items = document.querySelectorAll('.menu-item');

  if (!tabs.length || !items.length) return;

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const filter = tab.getAttribute('data-filter');

      // Update which tab button looks pressed/active
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');

      // Show/hide each menu item card based on its category
      items.forEach(function (item) {
        const matches = filter === 'all' || item.getAttribute('data-category') === filter;
        item.classList.toggle('is-hidden', !matches);
      });
    });
  });
})();

/* ---------------------------------------------------------------------
   2. SCROLL-REVEAL ANIMATION
   Targets: any element with class="reveal" (currently the menu
   section heading and each menu item card).
   Uses IntersectionObserver to add "is-visible" the first time an
   element scrolls into the viewport, which triggers the fade/rise
   CSS transition defined in styles.css. Skips straight to visible
   for users who have "prefers-reduced-motion" turned on.
   --------------------------------------------------------------------- */
(function setupScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Show everything immediately, no animation
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // only animate in once per element
        }
      });
    },
    { threshold: 0.15 } // trigger once ~15% of the element is visible
  );

  revealEls.forEach(function (el) { observer.observe(el); });
})();

/* ---------------------------------------------------------------------
   3. PRIVATE EVENTS FORM
   Targets: #cafeForm (the inquiry form in the Contact/Events
   section) and #formStatus (the confirmation message under it).
   NOTE: This form does not send data anywhere yet — there is no
   backend wired up. It only prevents the page reload and shows a
   friendly confirmation message. Before this site goes live, connect
   the form to a real service (e.g. Formspree, a simple serverless
   function, or an email API) so inquiries actually reach the cafe.
   --------------------------------------------------------------------- */
(function setupEventsForm() {
  const form = document.getElementById('cafeForm');
  const status = document.getElementById('formStatus');
  if (!form || !status) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // stop the default page reload/navigation
    status.classList.add('visible'); // reveal the "thanks" confirmation text
    form.reset(); // clear the form fields
  });
})();
