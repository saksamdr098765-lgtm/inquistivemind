import api from "./apiInstance"

export  function loginApi(data){
    return api.post('/auth/login',data)
}
export  function signUpApi(data){
    return api.post('/auth/createUser',data)
}
export  function sendOtp(data){
    return api.post('/auth/send-otp',data)
}
export  function verifyOtp(data){
    return api.post('/auth/verify-otp',data)
}
export  function logoutApi(){
    return api.post('/auth/logout')
}
export  function updatePasswordApi(data){
    return api.patch('/auth/update-password',data)
}
export  function forgotPasswordApi(data){
    return api.patch('/auth/forgot-password',data)
}
export function verifyPasswordSetupTokenApi(token){
    return api.post('/auth/password-setup/verify', { token })
}
export function completePasswordSetupApi(data){
    return api.post('/auth/password-setup/complete', data)
}

