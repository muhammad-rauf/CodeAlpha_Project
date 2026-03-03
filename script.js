document.getElementById('ageForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const day = parseInt(document.getElementById('day').value, 10);
    const month = parseInt(document.getElementById('month').value, 10);
    const year = parseInt(document.getElementById('year').value, 10);
    const resultDiv = document.getElementById('result');

   
    // create date object for dob
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    if (birthDate > today) {
        resultDiv.textContent = 'Date of birth cannot be in the future.';
        return;
    }

    // calculate age
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    resultDiv.textContent = `Age: ${years} years, ${months} months, ${days} days`;
});