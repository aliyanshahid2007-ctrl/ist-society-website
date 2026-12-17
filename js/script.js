

document.addEventListener('DOMContentLoaded', () => {
  const joinForm = document.getElementById('joinForm');
  const successBanner = document.getElementById('successBanner');

  if (!joinForm) return;

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (!inputEl || !errorEl) return true;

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

  joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (successBanner) successBanner.style.display = 'none';

    const fullName = document.getElementById('fullName');
    const regNo = document.getElementById('regNo');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const department = document.getElementById('department');
    const team = document.getElementById('team');
    const motivation = document.getElementById('motivation');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\-\s]{10,15}$/;

    const isNameValid = setFieldError(
      fullName,
      'fullNameError',
      fullName.value.trim().length < 3 ? 'Enter your full name (at least 3 characters).' : ''
    );

    const isRegValid = setFieldError(
      regNo,
      'regNoError',
      regNo.value.trim().length < 4 ? 'Enter a valid IST registration number.' : ''
    );

    const isEmailValid = setFieldError(
      email,
      'emailError',
      !emailRegex.test(email.value.trim()) ? 'Enter a valid email address.' : ''
    );

    const isPhoneValid = setFieldError(
      phone,
      'phoneError',
      !phoneRegex.test(phone.value.trim()) ? 'Enter a valid phone number (10–15 digits).' : ''
    );

    const isDeptValid = setFieldError(
      department,
      'departmentError',
      !department.value ? 'Please select your department.' : ''
    );

    const isTeamValid = setFieldError(
      team,
      'teamError',
      !team.value ? 'Please choose a preferred technical wing.' : ''
    );

    const isMotivationValid = setFieldError(
      motivation,
      'motivationError',
      motivation.value.trim().length < 15 ? 'Please write at least 15 characters about your interest.' : ''
    );

    if (
      isNameValid &&
      isRegValid &&
      isEmailValid &&
      isPhoneValid &&
      isDeptValid &&
      isTeamValid &&
      isMotivationValid
    ) {
      const applicantName = fullName.value.trim();
      const selectedWing = team.options[team.selectedIndex].text;

      if (successBanner) {
        successBanner.textContent = `Application submitted! Welcome, ${applicantName} — your request to join the ${selectedWing} wing has been recorded.`;
        successBanner.style.display = 'block';
      }

      joinForm.reset();
    }
  });
});
