import axios from "axios"
import axiosInstance from "./axiosInstance";
import { data } from "react-router-dom"
import { trTR } from "@mui/material/locale"



const apiService = async(httpMethod,url,reBody)=>{
    const reqConfig = {
        method :httpMethod,
        url,
        data:reBody
    }
    try{
        const response = await axiosInstance(reqConfig)
        return response

    }
    catch(err){
        throw err
    }
}
export default  apiService