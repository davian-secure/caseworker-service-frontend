import axiosInstance from "./axios";

class AuthService{
    login(form){
        return axiosInstance.post(`/auth/`, form);
    }
}

export default new AuthService();