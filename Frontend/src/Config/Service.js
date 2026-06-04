import axios from 'axios'

//Write base url of backend here

const url = 'http://localhost:8000/api/v1'
const api = axios.create({
    baseURL : url ,
    headers : {
        //Content-type is the type of data means kis type ka data ay ga , application/json means data text type hy , multipart/formdata means multiple type ka data hoga means image or text or files bhi hon gi
        "Content-type" : "application/json"
    },
    withCredentials : true
})

export default api;