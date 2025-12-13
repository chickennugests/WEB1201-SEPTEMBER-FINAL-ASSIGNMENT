window.addEventListener('DOMContentLoaded', () => {
  const inquiryRadios = document.querySelectorAll('input[name="inquiry-type"]');

  const guestsInput = document.getElementById('guests');
  const guestsWrapper = document.getElementById('guests-wrapper');

  const dateInput = document.getElementById('date');
  const timeInput = document.getElementById('time');
  const dateTimeWrapper = document.getElementById('datetime-wrapper');

  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);

  function resetFields() {
    guestsWrapper.classList.add('hidden');
    dateTimeWrapper.classList.add('hidden');

    guestsInput.disabled = true;
    dateInput.disabled = true;
    timeInput.disabled = true;

    guestsInput.value = '';
    dateInput.value = '';
    timeInput.value = '';
  }

  function updateFormFields() {
    const selected = document.querySelector('input[name="inquiry-type"]:checked')?.value;
    resetFields();

    if (selected === 'Reservation') {
      guestsWrapper.classList.remove('hidden');
      dateTimeWrapper.classList.remove('hidden');

      guestsInput.disabled = false;
      dateInput.disabled = false;
      timeInput.disabled = false;
    } else if (selected === 'Catering') {
      guestsWrapper.classList.remove('hidden');
      guestsInput.disabled = false;
    }
  }

  inquiryRadios.forEach(radio => radio.addEventListener('change', updateFormFields));

  updateFormFields();
});

