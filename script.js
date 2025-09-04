document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById("birthdate");
  const calculate = document.getElementById("calculate");
  const result = document.getElementById("result");

  // prevent selecting future date
  input.max = new Date().toISOString().split("T")[0];

  calculate.addEventListener('click', () => {
    if (!input.value) {
      result.textContent = 'Please select a birthdate.';
      return;
    }

    const birthDate = new Date(input.value);
    const today = new Date();

    if (birthDate > today) {
      result.textContent = 'Birthdate cannot be in the future.';
      return;
    }

    let age = today.getFullYear() - birthDate.getFullYear();
    let month = today.getMonth() - birthDate.getMonth();
    let day = today.getDate() - birthDate.getDate();

    if (month < 0 || (month === 0 && day < 0)) {
      age--;
    }

    if (month < 0) {
      month += 12;
    }

    if (day < 0) {
      const daysInLastMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      day += daysInLastMonth;
      month--;
      if (month < 0) {
        month += 12;
        age--;
      }
    }

    result.textContent = `Your age is ${age} years, ${month} months, and ${day} days.`;
  });
});
