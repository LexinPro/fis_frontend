import Axios from './axios';


const createVariable = async (token, fis_id, name, second_name, type) => {
    const response = await Axios.post(
        `/fuzzy/${fis_id}/variable/create`,
        { name, second_name, type },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    const data = await response.data;
    return data;
}

const getVariable = async (token, fisId, variableName) => {
    const response = await Axios.get(
        `/fuzzy/${fisId}/variable/${variableName}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    const data = await response.data;
    return data;
}

const updateVariable = async (token, fisId, variableName, variableData) => {
    const response = await Axios.patch(
        `/fuzzy/${fisId}/variable/${variableName}`,
        variableData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
}

const deleteVariable = async (token, fisId, variableName) => {
    const response = await Axios.delete(
        `/fuzzy/${fisId}/${variableName}/delete`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
}

export { createVariable, getVariable, updateVariable, deleteVariable }