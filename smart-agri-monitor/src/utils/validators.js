module.exports = {
    validateUserRegistration: (data) => {
        const { username, password, email } = data;
        const errors = {};

        if (!username || username.trim() === '') {
            errors.username = 'Username is required';
        }

        if (!password || password.length < 6) {
            errors.password = 'Password must be at least 6 characters long';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            errors.email = 'Invalid email format';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    },

    validateUserLogin: (data) => {
        const { username, password } = data;
        const errors = {};

        if (!username || username.trim() === '') {
            errors.username = 'Username is required';
        }

        if (!password) {
            errors.password = 'Password is required';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};