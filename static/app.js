// Harmless demo script for HackerOne report #4153619 (bunny.net cache poisoning).
// It stands in for an attacker-controlled script: it only writes a line into the page
// so the reader can see which host the script came from and where it is running.
document.title = 'H1 #4153619 XSS';
document.body.insertAdjacentHTML(
  'beforeend',
  '<h1 style="color:red;font-family:sans-serif">H1 #4153619: attacker script from ' +
    new URL(document.currentScript.src).host +
    ' is running on ' + document.domain + '</h1>'
);
