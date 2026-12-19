const form = document.getElementById('joinForm');

if (form) {
  const successBanner = document.getElementById('successBanner');

  function setError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      inputEl.classList.add('invalid');
      errorEl.textContent = message;
      return false;
    } else {
      inputEl.classList.remove('invalid');
      errorEl.textContent = '';
      return true;
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    successBanner.style.display = 'none';

    const fullName = document.getElementById('fullName');
    const regNo = document.getElementById('regNo');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const department = document.getElementById('department');
    const team = document.getElementById('team');
    const motivation = document.getElementById('motivation');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\-\s]{10,15}$/;

    const v1 = setError(fullName, 'fullNameError', fullName.value.trim().length < 3 ? 'Enter your full name (at least 3 characters).' : '');
    const v2 = setError(regNo, 'regNoError', regNo.value.trim().length < 4 ? 'Enter a valid IST registration number.' : '');
    const v3 = setError(email, 'emailError', !emailRegex.test(email.value.trim()) ? 'Enter a valid email address.' : '');
    const v4 = setError(phone, 'phoneError', !phoneRegex.test(phone.value.trim()) ? 'Enter a valid phone number (10–15 digits).' : '');
    const v5 = setError(department, 'departmentError', !department.value ? 'Please select your department.' : '');
    const v6 = setError(team, 'teamError', !team.value ? 'Please choose a preferred wing.' : '');
    const v7 = setError(motivation, 'motivationError', motivation.value.trim().length < 15 ? 'Please write at least 15 characters about your interest.' : '');

    if (v1 && v2 && v3 && v4 && v5 && v6 && v7) {
      successBanner.style.display = 'block';
      form.reset();
    }
  });
}
