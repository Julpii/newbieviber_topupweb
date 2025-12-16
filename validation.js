btn.onclick = function() {
    validateAndSubmit();
}

function validateAndSubmit() {
    let isValid = true;

    // User ID validation
    const userId = document.getElementById('usernameText').value;
    const userIdError = document.getElementById('userIdError');
    const userIdErrorMessage = validateUserId(userId);
    
    if (userIdErrorMessage) {
        userIdError.textContent = userIdErrorMessage;
        isValid = false;
    } else {
        userIdError.textContent = '';
    }
    
    // If the form is valid, call the submitForm function
    if (isValid) {
        openModal();
    }
}