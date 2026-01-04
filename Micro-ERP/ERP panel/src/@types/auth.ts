export type SignInCredential = {
    username?: string
    password?: string
    refresh_token?: string
    loginState: string
}

export type SignInResponse = {
    data: {
        accessToken: {
            username: string | null
            rolename: string | null
            fullName: string | null
            role: string
            access_token: string
            refresh_token: string
            token_type: string
            expires_in: string // چون مقدارش رشته‌ایه مثل "2627999(برحسب ثانیه)"
            expires: string | null
            guid: string
            id: number
        }
        state: string 
        expirationTime: string | null       
    }
    isSuccess: boolean
    statusCode: number
    message: string

    user?: {
        userId: string
        userName: string
        authority: string[]
        avatar: string
    }
}

export type SignUpResponse = {
    data: {
        expirationTime: number
        state: string
    }
    isSuccess: boolean
    statusCode: number
    message: string
}

export type SignUpCredential = {
    username: string
    password: string
    email?: string
    fullName: string
    confirmPassword: string
}
export type SendOtpCredential = {
    phoneNumber: string
}

export type verifiedUserCredential = {
    username?: string
    phoneNumber?: string
    otpCode?: string
    password?: string
}

export type ForgotPassword = {
    phoneNumber: string
}

export type ResetPassword = {
    password: string
}

export type AuthResult = Promise<{
    status: string
    message: string
    expirationTime?: number
}>

export type User = {
    userId?: string | null
    avatar?: string | null
    userName?: string | null
    email?: string | null
    authority?: string[]
}

export type Token = {
    accessToken: string
    refereshToken?: string
}

export type OauthSignInCallbackPayload = {
    onSignIn: (tokens: Token, user?: User) => void
    redirect: () => void
}
