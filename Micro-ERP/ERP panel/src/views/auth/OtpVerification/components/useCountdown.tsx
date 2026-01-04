import { useEffect, useState } from 'react'

function useCountdown(initialSeconds: number) {
    const [secondsLeft, setSecondsLeft] = useState(initialSeconds)

    useEffect(() => {
        if (secondsLeft <= 0) return

        const timer = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer)
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [secondsLeft])

    const minutes = Math.floor(secondsLeft / 60)
    const seconds = secondsLeft % 60

    return { minutes, seconds, secondsLeft }
}

export default useCountdown
