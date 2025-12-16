function validateUserId(userId) {
    const userIdPattern = /^[a-z0-9]{1,20}$/;
    if (!userId) {
        return 'User ID is required.';
    } else if (!userIdPattern.test(userId)) {
        return 'User ID must be lowercase, no special characters, and maximum 20 characters.';
    }
    return '';
}
