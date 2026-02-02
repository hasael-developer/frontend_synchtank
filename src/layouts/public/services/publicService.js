//unica responsabilidad es hacer las peticiones a la api y retorna una respuesta o un error

import apiClient from "../../../api/axiosConfig";

export default {
    async getTracks() {
        try {
            const response = await apiClient.get('/tracks')
            return response.data
        } catch (error) {
            throw error.response.data  || error
        }
    },
}