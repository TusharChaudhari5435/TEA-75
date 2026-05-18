import axios from 'axios';

const defaultRegistrationPayload = {
  email: 'chaudharit887@gmail.com',
  name: 'Tushar Chaudhari',
  mobileNo:'7038983573',
  githubUsername: 'Tushar-Chaudhari5435',
  rollNo: '75',
  accessCode: 'fzEQSQ'
};

const register = async (registrationData = defaultRegistrationPayload) => {
  try {
    const response = await axios.post(
      'http://4.224.186.213/evaluation-service/register',
      registrationData
    );
    return response.data;
  } catch (error) {
    console.error('Error registering:', error.response?.data ?? error.message);
    throw error;
  }
};

export { register };