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
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.10 });

fadeEls.forEach(function (el) {
  observer.observe(el);
});


const passwordInput = document.getElementById('passwordInput');
const strengthLabel = document.getElementById('strengthLabel');

passwordInput.addEventListener('input', function () {
  var pw = passwordInput.value;

  var hasLength  = pw.length >= 8;
  var hasUpper   = /[A-Z]/.test(pw);
  var hasLower   = /[a-z]/.test(pw);
  var hasNumber  = /[0-9]/.test(pw);
  var hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pw);

  var score = [hasLength, hasUpper, hasLower, hasNumber, hasSpecial]
              .filter(Boolean).length;

  if (pw.length === 0) {
    strengthLabel.style.color = '#6B7280';
    strengthLabel.textContent = 'Enter a password to check';
    return;
  }

  if (score <= 2) {
    strengthLabel.textContent = 'Weak';
    strengthLabel.style.color = '#DC2626'; 
  } else if (score === 3 || score === 4) {
    strengthLabel.textContent = 'Medium';
    strengthLabel.style.color = '#D97706'; 
  } else {
    strengthLabel.textContent = 'Strong';
    strengthLabel.style.color = '#16A34A'; 
  }
});