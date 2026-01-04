import ApiService from './ApiService'
import endpointConfig from '@/configs/endpoint.config'
import type {
    SignInCredential,
    SignUpCredential,
     ForgotPassword,
    ResetPassword,
    SignInResponse,
    SignUpResponse,
    SendOtpCredential,
    verifiedUserCredential,
} from '@/@types/auth'

export async function apiSignIn(data: SignInCredential) {
    return ApiService.fetchDataWithAxios<SignInResponse>({
        url: endpointConfig.signIn,
        method: 'post',
        data,
    })
}

export async function apiSignUp(data: SignUpCredential) {
    return ApiService.fetchDataWithAxios<SignUpResponse>({
        url: endpointConfig.signUp,
        method: 'post',
        data,
    })
}

export async function apiSendOtpCredential(data: SendOtpCredential) {
    return ApiService.fetchDataWithAxios<SignUpResponse>({
        url: `/User/GenerateAuthCode/${data.phoneNumber}`,
        method: 'post',
    })
}

export async function apiVerifiedUsername(data: verifiedUserCredential) {
    return ApiService.fetchDataWithAxios<SignUpResponse>({
        url: `/User/VerifiedUsername/${data.phoneNumber}/${data.otpCode}`,
        method: 'post',
    })
}
export async function apiVerifiedTwoStepSignIn(data: verifiedUserCredential) {
    return ApiService.fetchDataWithAxios<SignInResponse>({
        url: `/User/SingleStageLoginWithCode`,
        method: 'post',
        data,
    })
}

export async function apiSignOut() {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.signOut,
        method: 'post',
    })
}



export async function apiResetPassword<T>(data: ResetPassword) {
    return ApiService.fetchDataWithAxios<T>({
        url: endpointConfig.resetPassword,
        method: 'post',
        data,
    })
}

export async function apiForgotPassword<T>(data: ForgotPassword) {
    return ApiService.fetchDataWithAxios<T>({
        url: endpointConfig.resetPassword,
        method: 'post',
        data,
    })
}


