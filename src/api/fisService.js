import Axios from './axios';


const create = async (token, name, second_name) => {
    const response = await Axios.post(
        '/fuzzy/create',
        { name, second_name },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    const data = await response.data;
    return data;
}

const getOne = async (token, fisId) => {
    const response = await Axios.get(
        `/fuzzy/${fisId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    const data = await response.data;
    
    return data;
}

const updateConfig = async (token, fisId, fisConfig) => {
    const response = await Axios.patch(
        `/fuzzy/${fisId}`,
        fisConfig,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
}

const fitConfig = async (token, fisId, data) => {
    const response = await Axios.post(
        `/fuzzy/${fisId}/fit`,
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return await response.data;
}

const deleteConfig = async (token, fisId) => {
    const response = await Axios.delete(
        `/fuzzy/${fisId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
}


export { create, getOne, updateConfig, fitConfig, deleteConfig }