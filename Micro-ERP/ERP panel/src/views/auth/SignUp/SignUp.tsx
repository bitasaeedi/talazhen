import Logo from '@/components/template/Logo'

import SignUpForm from './components/SignUpForm'
// import ActionLink from '@/components/shared/ActionLink'
import { useThemeStore } from '@/store/themeStore'
import useTranslation from '@/utils/hooks/useTranslation'
import { ActionLink } from '@/components/shared'

type SignUpProps = {
    disableSubmit?: boolean
    signInUrl?: string
}

export const SignUpBase = ({
     signInUrl = '/sign-in',
    disableSubmit,
}: SignUpProps) => {
    const { t } = useTranslation()
    const mode = useThemeStore((state) => state.mode)

    return (
        <>
        {/* logo and title */}
            <div className="mb-8">
                <Logo
                    type="streamline"
                    mode={mode}
                    imgClass="mx-auto"
                    logoWidth={60}
                />
            </div>
            <div className="mb-8">
                <h3 className="mb-1">{t('auth.signUp.submitButton')}</h3>
                {/* <p className="font-semibold heading-text">
                    And lets get started with your free trial
                </p> */}
            </div>
            
            <SignUpForm disableSubmit={disableSubmit}  />
            <div className="mt-4 text-center">
                <span>{t('auth.resetPassword.backText')} </span>
                <ActionLink
                    to={signInUrl}
                    className="heading-text font-bold"
                    themeColor={false}
                >
                   {t('auth.resetPassword.signIn')}
                </ActionLink>
            </div>
        </>
    )
}

const SignUp = () => {
    return <SignUpBase />
}

export default SignUp
