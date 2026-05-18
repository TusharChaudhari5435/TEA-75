import {register} from '../services/registerServices.js';

const registerUser = async (req, res) => {
    try {
        const payload = req.body && Object.keys(req.body).length ? req.body : undefined;
        const registrationData = await register(payload);
        return res.status(200).json({
            success: true,
            data: registrationData,
            message: 'User registered successfully'
        });
    } catch (error) {
        console.error('Error registering user:', error.response?.data ?? error.message ?? error);
        const statusCode = error.response?.status || 500;
        const errorBody = error.response?.data || { message: 'Registration request failed' };

        return res.status(statusCode).json({
            success: false,
            error: errorBody,
            message: 'Unable to complete registration'
        });
    }
};

export { registerUser };

