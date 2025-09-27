const form = document.getElementById('optInForm');
const phoneInput = document.getElementById('phoneInput');
const optInCheckbox = document.getElementById('optInCheckbox');
const toast = document.getElementById('toast');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('closeModal');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const phone = phoneInput.value.trim();
  const optedIn = optInCheckbox.checked;

  // Validate phone: exactly 10 digits
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    alert('Please enter a valid 10-digit Indian phone number.');
    return;
  }

  if (!optedIn) {
    alert('Please check the box to receive updates.');
    return;
  }

  // Combine with +91 prefix
  const fullPhone = '+91' + phone;
  console.log("Phone:", fullPhone);
  console.log("Opted In:", optedIn);

  // Show toast
  toast.classList.add('show');

  // Close modal after a delay
  setTimeout(() => {
    toast.classList.remove('show');
    modal.style.display = 'none';
  }, 3000);
});

// Close modal on "X"
closeModalBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});
