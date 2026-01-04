// import ActionLink from '@/components/shared/ActionLink'
import GetPhoneNumberForm from './components/GetPhoneNumberForm'

// import { useNavigate } from 'react-router'
import useTranslation from '@/utils/hooks/useTranslation'

export const GetPhoneNumberBase = () => {

    const { t } = useTranslation()

    // const navigate = useNavigate()

    // const handleContinue = () => {
    //     navigate(signInUrl)
    // }

    return (
        <div>
            <div className="mb-6">
                <>
                    <h3 className="mb-2">{t('auth.getPhoneNumber.title')}</h3>
                    <p className="font-semibold heading-text">
                        {t('auth.getPhoneNumber.description')}
                    </p>
                </>
            </div>

            <GetPhoneNumberForm/>
        </div>
    )
}

const GetPhoneNumber = () => {
    return <GetPhoneNumberBase />
}

export default GetPhoneNumber
