simsab
======

This is the personal website of [Simon Sablowski](https://simsab.net).

It is a static site without build step or dependencies: open `index.html` in a browser, or serve the directory with any web server, for example:

    python -m http.server

Structure:

- `index.html`: all content, including the legal notice and privacy policy
- `client-engagements/index.html`: sub-page with selected client engagements and a wall of client logos
- `services/index.html`: sub-page with services and courses; update the course dates and links there
- `assets/css/main.css`: styles
- `assets/js/main.js`: navigation (smooth scrolling to `#focus`, `#services`, … and switching to `#legal-notice` and `#privacy-policy`)
- `assets/js/courses.js`: shows the months of the course dates on the courses card of the services page
- `assets/fonts`: self-hosted Alegreya and Nunito (SIL Open Font License)
- `assets/images`: portrait, illustrations, client logos, favicon and social card
