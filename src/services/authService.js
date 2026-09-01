import api from "./api";

const registerUser = (data)=>{
    return api.post("/auth/register",data);
};
const loginUser = (data)=>{
    return api.post("/auth/login",data);
}

const verifyOtp = (data)=>{
    return api.post("/auth/verify-otp",data)
}

export {registerUser,loginUser,verifyOtp};