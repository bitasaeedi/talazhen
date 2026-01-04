import { useMemo, lazy } from 'react'
import { useLocation } from 'react-router'
import type { CommonProps } from '@/@types/common'
import type { LazyExoticComponent, JSX } from 'react'

type LayoutType = 'simple' | 'split' | 'side'

type Layouts = Record<
    LayoutType,
    LazyExoticComponent<<T extends CommonProps>(props: T) => JSX.Element>
>

const layouts: Layouts = {
    simple: lazy(() => import('./Simple')),
    split: lazy(() => import('./Split')),
    side: lazy(() => import('./Side')),
}

const AuthLayout = ({ children }: CommonProps) => {
    const { pathname } = useLocation()

    const layoutType: LayoutType = useMemo(() => {
        // Use simple layout ONLY for sign-up, otherwise side layout
        return pathname === '/sign-up' ? 'side' : 'side'
    }, [pathname])

    const Layout = useMemo(() => {
        return layouts[layoutType]
    }, [layoutType])

    return <Layout>{children}</Layout>
}

export default AuthLayout
