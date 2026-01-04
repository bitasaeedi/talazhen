import { Suspense, lazy } from 'react'
import Loading from '@/components/shared/Loading'

const HrRemoteApp = lazy(() => import('HrApp/HrApp'))

const HrRemote = () => {
    return (
        <Suspense fallback={<Loading loading={true} className="w-full" />}>
            <HrRemoteApp />
        </Suspense>
    )
}

export default HrRemote


