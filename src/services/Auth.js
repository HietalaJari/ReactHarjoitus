import axios from "axios"

const baseUrl = "https://localhost:7138/api/authentication"

const authenticate = (credentials) => {
    return axios.post(baseUrl, credentials)
    
}

export default { authenticate }