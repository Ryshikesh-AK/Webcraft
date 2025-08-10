document.addEventListener('DOMContentLoaded', function () {
  const passwordInput = document.getElementById('password');
  const requirementsBox = document.getElementById('password-requirements');
  const signupBtn = document.getElementById('signup-btn');
  const strengthMsg = document.getElementById('password-strength');

  const lower = document.getElementById('lower');
  const upper = document.getElementById('upper');
  const number = document.getElementById('number');
  const length = document.getElementById('length');

    // Show checklist on focus
  passwordInput.addEventListener('focus', () => {
    requirementsBox.style.display = 'block';
  });

  // Hide checklist on blur (optional — keep if you want)
  passwordInput.addEventListener('blur', () => {
    if (passwordInput.value === "") {
      requirementsBox.style.display = 'none';
    }
  });

  passwordInput.addEventListener('input', function () {
    const password = passwordInput.value;
    let strength = 0;

    if (!password) {
      strengthMsg.textContent = '';
      signupBtn.disabled = true;
      return;
    }

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[\W]/.test(password)) strength++;

    if (strength < 3) {
      strengthMsg.textContent = 'Weak password';
      strengthMsg.style.color = 'red';
      signupBtn.disabled = true;
    } else if (strength === 3) {
      strengthMsg.textContent = 'Medium password';
      strengthMsg.style.color = 'orange';
      signupBtn.disabled = false;
    } else {
      strengthMsg.textContent = 'Strong password';
      strengthMsg.style.color = 'green';
      signupBtn.disabled = false;
    }

     // Lowercase check
    if (/[a-z]/.test(password)) {
      lower.classList.add('valid');
      lower.classList.remove('invalid');
      strength++;
    } else {
      lower.classList.add('invalid');
      lower.classList.remove('valid');
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
      upper.classList.add('valid');
      upper.classList.remove('invalid');
      strength++;
    } else {
      upper.classList.add('invalid');
      upper.classList.remove('valid');
    }

    // Number check
    if (/\d/.test(password)) {
      number.classList.add('valid');
      number.classList.remove('invalid');
      strength++;
    } else {
      number.classList.add('invalid');
      number.classList.remove('valid');
    }

    // Length check
    if (password.length >= 8) {
      length.classList.add('valid');
      length.classList.remove('invalid');
      strength++;
    } else {
      length.classList.add('invalid');
      length.classList.remove('valid');
    }

    // Strength Message
    if (password === '') {
      strengthMsg.textContent = '';
      signupBtn.disabled = true;
    } else if (strength <= 2) {
      strengthMsg.textContent = 'Weak password';
      strengthMsg.style.color = 'red';
      signupBtn.disabled = true;
    } else if (strength === 3) {
      strengthMsg.textContent = 'Medium password';
      strengthMsg.style.color = 'orange';
      signupBtn.disabled = false;
    } else if (strength === 4) {
      strengthMsg.textContent = 'Strong password';
      strengthMsg.style.color = 'green';
      signupBtn.disabled = false;
    }
    
  });
});
