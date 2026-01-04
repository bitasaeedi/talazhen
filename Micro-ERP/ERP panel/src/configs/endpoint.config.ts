export const apiPrefix = 'https://erpapi.zookaar.com/api/v1'

const endpointConfig = {
    signIn: '/User/Login',
    signOut: '/sign-out',
    signUp: '/User/Register',
    sendOtp: '/User/GenerateAuthCode',
    resetPassword: '/reset-password',
}

export default endpointConfig
