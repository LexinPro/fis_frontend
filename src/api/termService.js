import Axios from "./axios";


const createTerm = async (token, fis_id, variableName, name, second_name) => {
    const response = await Axios.post(
        `/fuzzy/${fis_id}/variable/${variableName}/term/create`,
        { name, second_name },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    const data = await response.data;
    return data;
}

const updateTerm = async (token, fisId, variableName, termName, termData) => {
    const response = await Axios.patch(
        `/fuzzy/${fisId}/variable/${variableName}/term/${termName}`,
        termData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
}

const reorderTerms = async (token, fisId, variableName, terms) => {
    const response = await Axios.post(
        `/fuzzy/${fisId}/variable/${variableName}/terms`,
        terms,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    const data = await response.data;
    return data;
}

const deleteTerm = async (token, fis_id, variableName, name) => {
    const response = await Axios.delete(
        `/fuzzy/${fis_id}/${variableName}/${name}/delete`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    const data = await response.data;
    return data;
}


export { createTerm, updateTerm, reorderTerms, deleteTerm }