document.addEventListener('DOMContentLoaded', function () {

  // =============================
  // 📱 Mobile Menu Toggle
  // =============================
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // =============================
  // 📝 Form Validation
  // =============================
  const registerSection = document.getElementById('register');
  const form = registerSection ? registerSection.querySelector('form') : null;

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault(); // Prevent actual form submission

      const nameInput = form.querySelector('input[type="text"]');
      const emailInput = form.querySelector('input[type="email"]');
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();

      let isValid = true;

      // Clear previous errors
      clearErrors(form);

      // Validate Name
      if (name === '') {
        showError(nameInput, 'Name is required.');
        isValid = false;
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email === '') {
        showError(emailInput, 'Email is required.');
        isValid = false;
      } else if (!emailRegex.test(email)) {
        showError(emailInput, 'Please enter a valid email address.');
        isValid = false;
      }

      // If valid, show success (you can replace with API call)
      if (isValid) {
        alert(`Registration Successful! 🎉\nName: ${name}\nEmail: ${email}`);
        form.reset(); // Reset form fields
      }
    });

    // Helper: Show error under input
    function showError(input, message) {
      // Remove existing error
      const existingError = input.parentElement.querySelector('.error-text');
      if (existingError) {
        existingError.remove();
      }

      // Style input with border
      input.classList.add('border', 'border-red-500');

      // Create error element
      const errorDiv = document.createElement('p');
      errorDiv.className = 'error-text text-red-500 text-sm mt-1 text-left px-1';
      errorDiv.textContent = message;

      // Insert error after input
      input.parentElement.insertBefore(errorDiv, input.nextSibling);
    }

    // Helper: Clear all errors
    function clearErrors(form) {
      const inputs = form.querySelectorAll('input');
      inputs.forEach(input => {
        input.classList.remove('border', 'border-red-500');
        const error = input.parentElement.querySelector('.error-text');
        if (error) error.remove();
      });
    }
  }

});