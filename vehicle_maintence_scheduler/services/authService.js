import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const defaultAuthPayload = {
    email: 'chaudharit887@gmail.com',
    name: 'Tushar Chaudhari',
    rollNo: '75',
    accessCode: 'fzEQSQ'
};

const getAuthToken = async (authData) => {
    try {
        const payload = {
            ...defaultAuthPayload,
            ...authData,
            clientID: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET
        };

        if (!payload.clientID || !payload.clientSecret) {
            throw new Error('Missing CLIENT_ID or CLIENT_SECRET in environment configuration');
        }

        const response = await axios.post(
            'http://4.224.186.213/evaluation-service/auth',
            payload
        );
        return response.data.access_token || response.data.token;
    } catch (error) {
        console.error('Error fetching auth token:', error.response?.data ?? error.message ?? error);
        throw error;
    }
};

export {getAuthToken};