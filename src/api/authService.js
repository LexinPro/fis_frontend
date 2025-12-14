import Axios from './axios';


const login = async (email, password) => {
    const response = await Axios.post('/auth/login', { email, password });
    const data = await response.data;
    return data;
}

const register = async (username, email, password) => {
    const response = await Axios.post('/auth/register', { username, email, password });
    const data = await response.data;
    return data;
}


export { login, register }