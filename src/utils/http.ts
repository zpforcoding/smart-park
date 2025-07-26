import { message } from "antd"
import axios, {AxiosInstance, InternalAxiosRequestConfig, AxiosResponse} from "axios"

const http:AxiosInstance = axios.create({
    baseURL: "http://www.demo.com",
    timeout: 5000
})

// 请求拦截器
http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    console.log("config", config)
    return config
})


// 响应拦截器
http.interceptors.response.use((response: AxiosResponse) => {
    console.log("response", response)
    const res = response.data
    if(res.code != 200) {
        message.error(res.code + ":" + res.message)
        return 
    }
    return response.data
})
export default http