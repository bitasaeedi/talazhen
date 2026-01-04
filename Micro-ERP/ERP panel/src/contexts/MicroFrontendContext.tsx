import { createContext, useContext, useState, ReactNode } from 'react'

interface MicroApp {
    name: string
    host: string
    module: string
    title: string
}

interface MicroFrontendContextType {
    currentMicroApp: MicroApp | null
    loadMicroApp: (app: MicroApp) => void
    closeMicroApp: () => void
}

const MicroFrontendContext = createContext<MicroFrontendContextType | undefined>(undefined)

interface MicroFrontendProviderProps {
    children: ReactNode
}

export const MicroFrontendProvider = ({ children }: MicroFrontendProviderProps) => {
    const [currentMicroApp, setCurrentMicroApp] = useState<MicroApp | null>(null)

    const loadMicroApp = (app: MicroApp) => {
        setCurrentMicroApp(app)
    }

    const closeMicroApp = () => {
        setCurrentMicroApp(null)
    }

    return (
        <MicroFrontendContext.Provider
            value={{
                currentMicroApp,
                loadMicroApp,
                closeMicroApp,
            }}
        >
            {children}
        </MicroFrontendContext.Provider>
    )
}

export const useMicroFrontend = () => {
    const context = useContext(MicroFrontendContext)
    if (context === undefined) {
        throw new Error('useMicroFrontend must be used within a MicroFrontendProvider')
    }
    return context
}
