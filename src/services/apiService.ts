import axios from 'axios';

const loginUserNameApi = async (username: string, password?: string) => {
  try {
    const response = await axios.post(
      'https://5efb30ac80d8170016f7613d.mockapi.io/api/mock/login',
      { username, password },
    );

    return response;
  } catch (error) {
    throw new Error('Login failed');
  }
};

export { loginUserNameApi };

