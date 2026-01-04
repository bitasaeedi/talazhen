import { Suspense, lazy } from 'react'
import Loading from '@/components/shared/Loading'

const AdminPanelRemoteApp = lazy(() => import('AdminPanelApp/AdminPanelApp'))

const AdminPanelRemote = () => {
    return (
        <Suspense fallback={<Loading loading={true} className="w-full" />}>
            <AdminPanelRemoteApp />
        </Suspense>
    )
}

export default AdminPanelRemote


