import { BrowserRouter } from 'react-router'
import Theme from '@/components/template/Theme'
import Layout from '@/components/layouts'
import { AuthProvider } from '@/auth'
import { MicroFrontendProvider } from '@/contexts/MicroFrontendContext'
import MicroFrontendLoader from '@/components/shared/MicroFrontendLoader'
import Views from '@/views'
import appConfig from './configs/app.config'

if (appConfig.enableMock) {
    import('./mock')
}

function App() {
    return (
        <Theme>
            <BrowserRouter basename="/main">
                <AuthProvider>
                    <MicroFrontendProvider>
                        <Layout>
                            <Views />
                        </Layout>
                        <MicroFrontendLoader />
                    </MicroFrontendProvider>
                </AuthProvider>
            </BrowserRouter>
        </Theme>
    )
}

export default App
