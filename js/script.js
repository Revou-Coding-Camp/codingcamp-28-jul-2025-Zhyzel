welcomeMessage();

function validateForm() {
    const nameInput = document.getElementById('name-input');
    const genderMaleInput = document.getElementById('gender-male');
    const genderFemaleInput = document.getElementById('gender-female');
    const dateOfBirthInput = document.getElementById(`dob-input`);
    const messageInput = document.getElementById(`message-input`)

    console.log(nameInput.value);
    if (nameInput.value === '' || (genderMaleInput.checked === false && genderFemaleInput.checked === false)|| dateOfBirthInput.value === `` || messageInput.value === ``) {
        alert('form cannot be empty.');
        return false;
    } else {
        const result = document.getElementById('resultForm');
        result.textContent = `Hello ${nameInput.value}, your form has been submitted successfully!
        kamu adalah seorang ${genderMaleInput.checked? `laki-laki`:`perempuan`}
        kamu lahir di tanggal ${dateOfBirthInput.value}
        dan pesan kamu adalah ${messageInput.value}
        `;
        
    }
}



function welcomeMessage() {
    const popup = prompt('Please enter your name:');
    if (popup) {
        const welcomeElement = document.getElementById('welcome-speech');
        welcomeElement.textContent = popup;
    }
}