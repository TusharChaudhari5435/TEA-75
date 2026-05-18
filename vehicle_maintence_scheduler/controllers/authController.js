import {getAuthToken} from '../services/authService.js';

const authenticateUser = async (req, res) => {
    try {
        const payload = req.body && Object.keys(req.body).length ? req.body : undefined;
        const token = await getAuthToken(payload);
        return res.json({
            success: true,
            token,
            message: 'Authentication successful'
        });
    } catch (error) {
        console.error('Error authenticating user:', error.response?.data ?? error.message ?? error);
        const statusCode = error.response?.status || 500;
        const errorBody = error.response?.data || { message: 'Authentication request failed' };
        return res.status(statusCode).json({
            success: false,
            error: errorBody,
            message: 'Authentication failed'
        });
    }
};

export { authenticateUser };