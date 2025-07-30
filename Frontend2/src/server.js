import axios from "axios";

const API2=axios.create({
    baseURL:"http://localhost:2000",
})
export default API2;