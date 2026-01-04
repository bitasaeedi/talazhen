import Alert from '@/components/ui/Alert'
import OtpVerificationForm from './components/OtpVerificationForm'
import sleep from '@/utils/sleep'
import useTimeOutMessage from '@/utils/hooks/useTimeOutMessage'
import useTranslation from '@/utils/hooks/useTranslation'
import { useLocation } from 'react-router'

export const OtpVerificationBase = () => {
    const [otpVerified, setOtpVerified] = useTimeOutMessage()
    const [otpResend, setOtpResend] = useTimeOutMessage()
    const { t } = useTranslation()
    const location = useLocation()

    // Get expiration time from navigation state, default to 120 seconds
    const expirationTime = location.state?.expirationTime || 120
    const phoneNumber = location.state?.phoneNumber || 0
    const apiType =location?.state?.apiType || null

    const handleResendOtp = async () => {
        try {
            /** simulate api call with sleep */
            await sleep(500)
            setOtpResend('We have sent you One Time Password.')
        } catch (errors) {
            console.log(errors);
            
            // setMessage?.(
            //     typeof errors === 'string' ? errors : 'Some error occured!',
            // )
        }
    }

    return (
        <div>
            <div className="mb-8">
                <h3 className="mb-2">{t('auth.otp.OTPVerification')}</h3>
                <p className="font-semibold heading-text">
                    {t('auth.otp.OtpText')}
                </p>
            </div>
           
            {otpResend && (
                <Alert showIcon className="mb-4" type="info">
                    <span className="break-all">{otpResend}</span>
                </Alert>
            )}
            {otpVerified && (
                <Alert showIcon className="mb-4" type="success">
                    <span className="break-all">{otpVerified}</span>
                </Alert>
            )}
            <OtpVerificationForm
                // setMessage={setMessage}
                setOtpVerified={setOtpVerified}
                expirationTime={expirationTime}
                phoneNumber={phoneNumber}
                apiType={apiType}
            />
            <div className="mt-4 text-center">
                <span className="font-semibold">
                    {' '}
                    {t('auth.otp.didntResive')}
                </span>
                <button
                    className="heading-text font-bold underline"
                    onClick={handleResendOtp}
                >
                    {t('auth.otp.ResendOTP')}
                </button>
            </div>
        </div>
    )
}

const OtpVerification = () => {
    return <OtpVerificationBase />
}

export default OtpVerification
