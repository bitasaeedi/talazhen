import { useEffect, useMemo, useState } from 'react'
import App from './App'

function getToken(): string | null {
    try {
        const ls = typeof window !== 'undefined' ? window.localStorage : null
        const ss = typeof window !== 'undefined' ? window.sessionStorage : null
        const fromLocal = ls ? ls.getItem('token') : null
        if (fromLocal) return fromLocal
        const fromSession = ss ? ss.getItem('token') : null
        if (fromSession) return fromSession
        if (typeof document !== 'undefined') {
            const match = document.cookie.match(/(?:^|; )token=([^;]+)/)
            return match ? decodeURIComponent(match[1]) : null
        }
        return null
    } catch {
        return null
    }
}

const RemoteAuthGate = () => {
    const [authorized, setAuthorized] = useState(false)
    const token = useMemo(() => getToken(), [])

    useEffect(() => {
        if (token) {
            setAuthorized(true)
        } else {
            // Redirect to host login
            try {
                window.location.href = '/'
            } catch {
                // no-op
            }
        }
    }, [token])

    if (!authorized) {
        return null
    }

    return <App />
}

export default RemoteAuthGate


