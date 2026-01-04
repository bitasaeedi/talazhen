import { createContext } from 'react'
import type {
    SignInCredential,
    SignUpCredential,
    AuthResult,
    User,
    OauthSignInCallbackPayload,
    SendOtpCredential,
    verifiedUserCredential,
} from '@/@types/auth'

type Auth = {
    expirationTime:number
    setExpirationTime: React.Dispatch<React.SetStateAction<number>>
    authenticated: boolean
    user: User
    signIn: (values: SignInCredential) => AuthResult
    signUp: (values: SignUpCredential) => AuthResult
    generateAuthCode:(values: SendOtpCredential) => AuthResult
    verifiedUsername :(values: verifiedUserCredential) => AuthResult
    verifiedTwoStepSignIn :(values: verifiedUserCredential) => AuthResult
    signOut: () => void
    oAuthSignIn: (
        callback: (payload: OauthSignInCallbackPayload) => void,
    ) => void
}

const defaultFunctionPlaceHolder = async (): AuthResult => {
    await new Promise((resolve) => setTimeout(resolve, 0))
    return {
        status: '',
        message: '',
    }
}

const defaultOAuthSignInPlaceHolder = (
    callback: (payload: OauthSignInCallbackPayload) => void,
): void => {
    callback({
        onSignIn: () => {},
        redirect: () => {},
    })
}

const AuthContext = createContext<Auth>({
    expirationTime:120,
    setExpirationTime: () => {},
    authenticated: false,
    user: {},
    signIn: async () => defaultFunctionPlaceHolder(),
    signUp: async () => defaultFunctionPlaceHolder(),
    generateAuthCode :async () => defaultFunctionPlaceHolder(),
    verifiedUsername :async () => defaultFunctionPlaceHolder(),
    verifiedTwoStepSignIn :async () => defaultFunctionPlaceHolder(),
    signOut: () => {},
    oAuthSignIn: defaultOAuthSignInPlaceHolder,
})

export default AuthContext
