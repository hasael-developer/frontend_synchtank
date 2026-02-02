//unica responsabilidad , establecer el punto de conexion con el api. 

import axios from 'axios'

const apiClient = axios.create({
    baseURL: "http://localhost/backend_synchtank/public/api",
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    },
})

export default apiClient