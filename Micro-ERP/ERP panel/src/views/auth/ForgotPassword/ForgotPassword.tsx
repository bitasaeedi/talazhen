// import Button from '@/components/ui/Button'
import ActionLink from '@/components/shared/ActionLink'
import ForgotPasswordForm from './components/ForgotPasswordForm'

// import { useNavigate } from 'react-router'
import useTranslation from '@/utils/hooks/useTranslation'

type ForgotPasswordProps = {
    signInUrl?: string
}

export const ForgotPasswordBase = ({
    signInUrl = '/sign-in',
}: ForgotPasswordProps) => {
    // const [message, setMessage] = useTimeOutMessage()

    const { t } = useTranslation()

    // const navigate = useNavigate()

    // const handleContinue = () => {
    //     navigate(signInUrl)
    // }

    return (
        <div>
            <div className="mb-6">
                <>
                    <h3 className="mb-2">{t('auth.forgotPassword.title')}</h3>
                    <p className="font-semibold heading-text">
                        {t('auth.forgotPassword.description')}
                    </p>
                </>
            </div>

            <ForgotPasswordForm/>
            <div className="mt-4 text-center">
                <span> {t('auth.forgotPassword.backText')} </span>
                <ActionLink
                    to={signInUrl}
                    className="heading-text font-bold"
                    themeColor={false}
                >
                    {t('auth.forgotPassword.signIn')}
                </ActionLink>
            </div>
        </div>
    )
}

const ForgotPassword = () => {
    return <ForgotPasswordBase />
}

export default ForgotPassword
