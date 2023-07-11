import axios from 'axios'

export default axios.create({
    baseURL: 'https://petbackend-production.up.railway.app' 
})