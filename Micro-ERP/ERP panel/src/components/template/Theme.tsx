import { useEffect } from 'react'
import ConfigProvider from '@/components/ui/ConfigProvider'
import { themeConfig } from '@/configs/theme.config'
import useDarkMode from '@/utils/hooks/useDarkMode'
import useThemeSchema from '@/utils/hooks/useThemeSchema'
import useLocale from '@/utils/hooks/useLocale'
import useDirection from '@/utils/hooks/useDirection'
import type { CommonProps } from '@/@types/common'
import { useLocaleStore } from '@/store/localeStore'

const Theme = (props: CommonProps) => {
    useThemeSchema()
    useDarkMode()
    const [direction, setDirection] = useDirection()

    const { locale } = useLocale()
    const { currentLang } = useLocaleStore((state) => state)

    // Update direction when language changes
    useEffect(() => {
        const newDirection = currentLang === "fa" ? 'rtl' : 'ltr'
        if (direction !== newDirection) {
            setDirection(newDirection)
        }
    }, [currentLang, direction, setDirection])

    return (
        <ConfigProvider
            value={{
                locale: locale,
                ...themeConfig,
                direction: direction,
            }}
        >
            {props.children}
        </ConfigProvider>
    )
}

export default Theme
