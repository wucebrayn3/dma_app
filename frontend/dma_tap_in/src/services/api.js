import axios from 'axios';

const API = axios.create(
    {
        baseURL: process.env.DMA_REACT_APP_BASE_URL
    }
);

 export default API;