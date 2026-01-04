import { Suspense, lazy } from 'react'
import Loading from '@/components/shared/Loading'

const AccountingRemoteApp = lazy(() => import('AccountingApp/AccountingApp'))

const AccountingRemote = () => {
    return (
        <Suspense fallback={<Loading loading={true} className="w-full" />}>
            <AccountingRemoteApp />
        </Suspense>
    )
}

export default AccountingRemote


