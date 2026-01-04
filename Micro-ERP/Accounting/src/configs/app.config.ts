export type AppConfig = {
    apiPrefix: string
    authenticatedEntryPath: string
    entryPathHome: string
    unAuthenticatedEntryPath: string
    locale: string
    accessTokenPersistStrategy: 'localStorage' | 'sessionStorage' | 'cookies'
    enableMock: boolean
    activeNavTranslation: boolean
}

const appConfig: AppConfig = {
    apiPrefix: 'https://erpapi.zookaar.com/api/v1',
    authenticatedEntryPath: '/dashboard',
    entryPathHome: '/home',
    unAuthenticatedEntryPath: '/sign-in',
    locale: 'fa',
    accessTokenPersistStrategy: 'localStorage',
    enableMock: true,
    activeNavTranslation: true,
}

export default appConfig
