import { useEffect, useRef, useState } from 'react'
import Loading from './Loading'

interface MicroFrontendProps {
    name: string
    host: string
    module: string
    onError?: (error: Error) => void
}

type RemoteContainer = {
    get: (module: string) => Promise<() => unknown>
}

type ReactDOMLike = {
    createRoot?: (container: Element | DocumentFragment) => { render: (element: unknown) => void }
}

declare global {
    interface Window {
        [key: string]: RemoteContainer | unknown
        React?: unknown
        ReactDOM?: ReactDOMLike | unknown
    }
}

const MicroFrontend = ({ name, host, module, onError }: MicroFrontendProps) => {
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<Error | null>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const scriptRef = useRef<HTMLScriptElement | null>(null)
    const addedScriptRef = useRef(false)

    useEffect(() => {
        const loadMicroFrontend = async () => {
            try {
                setLoading(true)
                setError(null)

                // Reuse existing remote script if already present, otherwise add one
                const src = `${host}/assets/remoteEntry.js`
                const existingScript = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null
                if (!existingScript) {
                    const script = document.createElement('script')
                    script.src = src
                    script.type = 'text/javascript'
                    script.async = true
                    script.crossOrigin = 'anonymous'
                    script.setAttribute('data-mf-remote', name)

                    scriptRef.current = script
                    addedScriptRef.current = true

                    // Wait for script to load
                    await new Promise((resolve, reject) => {
                        script.onload = resolve
                        script.onerror = reject
                        document.head.appendChild(script)
                    })
                } else {
                    // If already present, use it and do not attempt to remove later
                    scriptRef.current = existingScript
                    addedScriptRef.current = false
                }

                // Get the remote module
                const remoteModule = window[name] as RemoteContainer | undefined
                if (!remoteModule || typeof remoteModule.get !== 'function') {
                    throw new Error(`Remote module ${name} not found`)
                }

                // Initialize the remote module
                const factory = await remoteModule.get(module)
                const Module = factory() as { default?: unknown }

                // Mount the component
                const container = containerRef.current
                if (container) {
                    // Clear previous content
                    container.innerHTML = ''
                    
                    // Create a new div for the micro frontend
                    const microFrontendDiv = document.createElement('div')
                    microFrontendDiv.id = `${name}-container`
                    container.appendChild(microFrontendDiv)

                    // Mount the component
                    if (Module.default) {
                        // For React components: require createRoot (React 18+)
                        const React = window.React as { createElement: (...args: unknown[]) => unknown } | undefined
                        const ReactDOM = window.ReactDOM as ReactDOMLike | undefined
                        if (React && ReactDOM && typeof ReactDOM.createRoot === 'function') {
                            const root = ReactDOM.createRoot(microFrontendDiv)
                            root.render(React.createElement(Module.default as unknown))
                        } else {
                            throw new Error('React 18+ with ReactDOM.createRoot is required')
                        }
                    } else {
                        // For other types of modules
                        microFrontendDiv.innerHTML = Module.toString()
                    }
                }

                setLoading(false)
            } catch (err) {
                const error = err instanceof Error ? err : new Error('Failed to load micro frontend')
                setError(error)
                setLoading(false)
                onError?.(error)
            }
        }

        loadMicroFrontend()

        // Cleanup function
        return () => {
            // Only remove the script tag if we were the ones who added it
            try {
                if (addedScriptRef.current && scriptRef.current && scriptRef.current.parentNode) {
                    scriptRef.current.parentNode.removeChild(scriptRef.current)
                }
            } catch {
                // no-op: best-effort cleanup
            }
            const container = containerRef.current
            if (container) {
                container.innerHTML = ''
            }
        }
    }, [name, host, module, onError])

    if (error) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <h3 className="text-lg font-semibold text-red-600 mb-2">
                        Failed to load {name}
                    </h3>
                    <p className="text-gray-600">{error.message}</p>
                </div>
            </div>
        )
    }

    if (loading) {
        return <Loading loading={true} className="w-full h-64" />
    }

    return <div ref={containerRef} className="w-full h-full" />
}

export default MicroFrontend
