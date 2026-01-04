import axios from 'axios'
import appConfig from '@/configs/app.config'
import { useSessionUser, useToken } from '@/store/authStore'
import {
    TOKEN_TYPE,
    REQUEST_HEADER_AUTH_KEY,
} from '@/constants/api.constant'
import type { AxiosError, InternalAxiosRequestConfig } from 'axios'

const unauthorizedCode = [401, 419, 440]

const AxiosResponseIntrceptorErrorCallback = async (
    error: AxiosError,
): Promise<any> => {
    const { response, config } = error
    const { setToken, setRefreshToken, refreshToken } = useToken()

    if (response && unauthorizedCode.includes(response.status)) {
        // try refresh token flow only once per request
        const originalConfig = config as InternalAxiosRequestConfig & { _retry?: boolean }

        if (originalConfig && !originalConfig._retry) {
            originalConfig._retry = true

            // determine refresh token value
            const storedRefresh = refreshToken || ''

            if (storedRefresh) {
                try {
                    const refreshUrl = `${appConfig.apiPrefix.replace(/\/$/, '')}/User/GetTokenWithRefreshToken/${storedRefresh}`
                    const refreshResp = await axios.get(refreshUrl)

                    const newAccess =
                        refreshResp?.data?.data?.accessToken?.access_token ??
                        refreshResp?.data?.accessToken ??
                        ''
                    const newRefresh =
                        refreshResp?.data?.data?.accessToken?.refresh_token ??
                        refreshResp?.data?.refresh_token ??
                        ''

                    if (newAccess) {
                        setToken(newAccess)
                        if (setRefreshToken && newRefresh) setRefreshToken(newRefresh)

                        // update Authorization header and retry original request
                        if (originalConfig.headers) {
                            originalConfig.headers[REQUEST_HEADER_AUTH_KEY] = `${TOKEN_TYPE}${newAccess}`
                        }

                        return axios(originalConfig)
                    }
                } catch (err) {
                    // refresh failed, fall through to clearing session
                }
            }
        }

        // if we reach here, refresh didn't work — clear session
        setToken('')
        if (setRefreshToken) setRefreshToken('')
        useSessionUser.getState().setUser({})
        useSessionUser.getState().setSessionSignedIn(false)
    }

    return Promise.reject(error)
}

export default AxiosResponseIntrceptorErrorCallback
