import axios from "axios";

const baseUrl = "https://localhost:7138/api/customers";

const setToken = (newToken) => {
    localStorage.setItem("token", newToken);
};

const getConfig = () => {
    const token = localStorage.getItem("token");

    return {
        headers: token
            ? { Authorization: `Bearer ${token}` }
            : {}
    };
};

const getAll = () => {
    return axios.get(baseUrl, getConfig()).then(res => res.data);
};

const create = (newCustomer) => {
    return axios.post(baseUrl, newCustomer, getConfig());
};

const remove = (id) => {
    return axios.delete(`${baseUrl}/${id}`, getConfig());
};

const update = (object) => {
    return axios.put(`${baseUrl}/${object.customerId}`, object, getConfig());
};

export default { getAll, create, remove, update, setToken };