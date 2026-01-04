import { useState, useEffect } from 'react'
import MicroFrontend from './MicroFrontend'
import { Button } from '@/components/ui'
import { HiArrowLeft } from 'react-icons/hi2'
import { useMicroFrontend } from '@/contexts/MicroFrontendContext'

const MicroFrontendLoader = () => {
    const { currentMicroApp, closeMicroApp } = useMicroFrontend()
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        if (currentMicroApp) {
            setIsVisible(true)
            // Hide the main layout
            document.body.style.overflow = 'hidden'
        } else {
            setIsVisible(false)
            document.body.style.overflow = 'auto'
        }

        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [currentMicroApp])

    if (!isVisible || !currentMicroApp) {
        return null
    }

    const handleError = (error: Error) => {
        console.error(`Failed to load ${currentMicroApp.name}:`, error)
    }

    return (
        <div className="fixed inset-0 z-50 bg-white">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <Button
                        variant="plain"
                        size="sm"
                        icon={<HiArrowLeft />}
                        onClick={closeMicroApp}
                        className="text-gray-600 hover:text-gray-900"
                    >
                        بازگشت به داشبورد
                    </Button>
                    <div className="h-6 w-px bg-gray-300" />
                    <h1 className="text-lg font-semibold text-gray-900">
                        {currentMicroApp.title}
                    </h1>
                </div>
            </div>

            {/* Micro Frontend Content */}
            <div className="h-[calc(100vh-60px)] overflow-auto">
                <MicroFrontend
                    name={currentMicroApp.name}
                    host={currentMicroApp.host}
                    module={currentMicroApp.module}
                    onError={handleError}
                />
            </div>
        </div>
    )
}

export default MicroFrontendLoader
