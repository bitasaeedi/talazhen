import { useRef, useImperativeHandle, useState } from 'react'
import AuthContext from './AuthContext'
import appConfig from '@/configs/app.config'
import { useSessionUser, useToken } from '@/store/authStore'
import {
    apiSendOtpCredential,
    apiSignIn,
    apiSignOut,
    apiSignUp,
    apiVerifiedTwoStepSignIn,
    apiVerifiedUsername,
} from '@/services/AuthService'
import { REDIRECT_URL_KEY } from '@/constants/app.constant'
import { useNavigate } from 'react-router'
import type {
    SignInCredential,
    SignUpCredential,
    SendOtpCredential,
    AuthResult,
    OauthSignInCallbackPayload,
    User,
    Token,
    verifiedUserCredential,
} from '@/@types/auth'
import type { ReactNode, Ref } from 'react'
import type { NavigateFunction } from 'react-router'
import useTranslation from '@/utils/hooks/useTranslation'

type AuthProviderProps = { children: ReactNode }

export type IsolatedNavigatorRef = {
    navigate: NavigateFunction
}

const IsolatedNavigator = ({ ref }: { ref: Ref<IsolatedNavigatorRef> }) => {
    const navigate = useNavigate()

    useImperativeHandle(ref, () => {
        return {
            navigate,
        }
    }, [navigate])

    return <></>
}

function AuthProvider({ children }: AuthProviderProps) {
    const signedIn = useSessionUser((state) => state.session.signedIn)
    const user = useSessionUser((state) => state.user)
    const setUser = useSessionUser((state) => state.setUser)
    const setSessionSignedIn = useSessionUser(
        (state) => state.setSessionSignedIn,
    )
    const { token, setToken, setRefreshToken } = useToken()
    const [tokenState, setTokenState] = useState(token)
    const [expirationTime, setExpirationTime] = useState(120)
    const { t } = useTranslation()

    const authenticated = Boolean(tokenState && signedIn)

    const navigatorRef = useRef<IsolatedNavigatorRef>(null)

    const redirect = () => {
        const search = window.location.search
        const params = new URLSearchParams(search)
        const redirectUrl = params.get(REDIRECT_URL_KEY)

        navigatorRef.current?.navigate(
            redirectUrl ? redirectUrl : appConfig.authenticatedEntryPath,
        )
    }

    const handleSignIn = (tokens: Token, user?: User) => {
        setToken(tokens.accessToken)
        setTokenState(tokens.accessToken)
        // persist refresh token if provided
        if (setRefreshToken) {
            const refresh = (tokens as any).refereshToken ?? (tokens as any).refreshToken
            if (refresh) setRefreshToken(refresh)
        }
        setSessionSignedIn(true)

        if (user) {
            setUser(user)
        }
    }

    const handleSignOut = () => {
        setToken('')
        if (setRefreshToken) setRefreshToken('')
        setUser({})
        setSessionSignedIn(false)
    }

    const signIn = async (values: SignInCredential): AuthResult => {
        const { loginState } = values
        try {
            const resp = await apiSignIn(values)
            console.log('login res', resp)

            //one step login with username and password
            if (resp?.isSuccess && loginState === 'SingleStageLogin') {
                handleSignIn(
                    //set token and user to the store
                    {
                        accessToken: resp?.data?.accessToken?.access_token,
                        refereshToken: resp?.data?.accessToken?.refresh_token,
                    },
                    resp.user,
                )
                redirect()
                return {
                    status: 'Success',
                    message: '',
                }
            } else if (resp?.data?.state === 'NoStock') {
                return {
                    status: 'NoStock',
                    message: t('auth.signIn.noStockMessage'),
                }
            } else if (
                resp?.isSuccess &&
                (loginState === 'TwoStage' ||
                    loginState === 'SingleStageLoginWithCode')
            ) {
                return {
                    status: 'TwoStage',
                    message: '',
                }
            }
            return {
                status: 'failed',
                message: t('auth.signIn.unableSignin'),
            }
            // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        } catch (errors: any) {
            return {
                status: 'failed',
                message: errors?.response?.data?.message || errors.toString(),
            }
        }
    }

    // make an account
    const signUp = async (values: SignUpCredential): AuthResult => {
        try {
            const resp = await apiSignUp(values)
            console.log('sign up response', resp)

            if (resp) {
                // handleSignIn({ accessToken: resp.token }, resp.user)
                //  redirect()
                return {
                    status: resp?.data?.state,
                    message:
                        resp?.data?.state === 'Duplicate'
                            ? 'اکانتی با این شماره وجود دارد'
                            : '.اطلاعات کاربر با موفقیت ثبت شد',
                    expirationTime: resp?.data?.expirationTime,
                }
            }
            return {
                status: 'failed',
                message: 'Unable to sign up',
                expirationTime: 0,
            }
            // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        } catch (errors: any) {
            return {
                status: 'failed',
                message: errors?.response?.data?.message || errors.toString(),
            }
        }
    }

    // send otp code
    const generateAuthCode = async (values: SendOtpCredential): AuthResult => {
        try {
            const resp = await apiSendOtpCredential(values)
            console.log(resp)
            return {
                status: 'failed',
                message: 'Unable to sign up',
                expirationTime: 0,
            }
            // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        } catch (errors: any) {
            return {
                status: 'failed',
                message: errors?.response?.data?.message || errors.toString(),
            }
        }
    }

    // verify phone number with otp code
    const verifiedUsername = async (
        values: verifiedUserCredential,
    ): AuthResult => {
        try {
            const resp = await apiVerifiedUsername(values)
            console.log(resp)
            return {
                status: resp?.isSuccess ? 'success' : 'failed',
                message: resp?.message,
            }
            // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        } catch (errors: any) {
            return {
                status: 'failed',
                message: errors?.response?.data?.message || errors.toString(),
            }
        }
    }

    const verifiedTwoStepSignIn = async (
        values: verifiedUserCredential,
    ): AuthResult => {
        try {
            const resp = await apiVerifiedTwoStepSignIn(values)
            console.log(resp)
            handleSignIn(
                {
                    accessToken: resp?.data?.accessToken?.access_token,
                    refereshToken: resp?.data?.accessToken?.refresh_token,
                },
                resp.user,
            )
            redirect()
            return {
                status: resp?.isSuccess ? 'success' : 'failed',
                message: resp?.message,
            }
            // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        } catch (errors: any) {
            return {
                status: 'failed',
                message: errors?.response?.data?.message || errors.toString(),
            }
        }
    }

    const signOut = async () => {
        try {
            await apiSignOut()
        } finally {
            handleSignOut()
            navigatorRef.current?.navigate('/')
        }
    }
    const oAuthSignIn = (
        callback: (payload: OauthSignInCallbackPayload) => void,
    ) => {
        callback({
            onSignIn: handleSignIn,
            redirect,
        })
    }

    return (
        <AuthContext.Provider
            value={{
                authenticated,
                user,
                signIn,
                signUp,
                generateAuthCode,
                verifiedUsername,
                verifiedTwoStepSignIn,
                signOut,
                oAuthSignIn,
                expirationTime,
                setExpirationTime,
            }}
        >
            {children}
            <IsolatedNavigator ref={navigatorRef} />
        </AuthContext.Provider>
    )
}

export default AuthProvider
