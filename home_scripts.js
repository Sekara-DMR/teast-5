const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle.addEventListener('click', function () {
  navMenu.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  navToggle.classList.toggle('active');
  if (navToggle.classList.contains('active')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

navMenu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  });
});
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // animate only once
    }
  });
}, {
  threshold: 0.15
});

fadeEls.forEach(function (el) {
  observer.observe(el);
});

var securityTips = [
  "Use two-factor authentication (2FA) to add an extra layer of security to your accounts.",
  "Never share your passwords with anyone, including friends or family members.",
  "Keep your software and operating system updated to protect against known vulnerabilities.",
  "Use a strong, unique password for every online account you create.",
  "Be careful before clicking links in emails — always check the sender's address first.",
  "Back up your important files regularly to an external drive or secure cloud storage.",
  "Avoid using public Wi-Fi for banking or shopping. Use a VPN if necessary.",
  "Log out of accounts on shared or public computers when you are done.",
  "Be suspicious of unexpected messages asking for personal information or money.",
  "Check app permissions — only allow access to what the app truly needs."
];

var currentTipIndex = 0;
var tipTextEl = document.getElementById('tipText');
var nextTipBtn = document.getElementById('nextTipBtn');

function showTip(index) {
  tipTextEl.classList.add('fading');
  setTimeout(function () {
    tipTextEl.textContent = securityTips[index];
    tipTextEl.classList.remove('fading');
  }, 280);
}

showTip(currentTipIndex);

nextTipBtn.addEventListener('click', function () {
  currentTipIndex = (currentTipIndex + 1) % securityTips.length;
  showTip(currentTipIndex);
});

setInterval(function () {
  currentTipIndex = (currentTipIndex + 1) % securityTips.length;
  showTip(currentTipIndex);
}, 8000);
