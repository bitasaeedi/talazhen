import { useState } from 'react'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import OtpInput from '@/components/shared/OtpInput'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ZodType } from 'zod'
import type { CommonProps } from '@/@types/common'
import useTranslation from '@/utils/hooks/useTranslation'
import useCountdown from './useCountdown'
import { useAuth } from '@/auth'
import { useNavigate } from 'react-router'
import { Alert, toast } from '@/components/ui'

interface OtpVerificationFormProps extends CommonProps {
    setOtpVerified?: (message: string) => void
    setMessage?: (message: string) => void
    expirationTime?: number
    phoneNumber: string
    apiType?: string
}

type ForgotPasswordFormSchema = {
    otp: string
}

const OTP_LENGTH = 5

const validationSchema: ZodType<ForgotPasswordFormSchema> = z.object({
    otp: z.string().min(OTP_LENGTH, { message: 'Please enter a valid OTP' }),
})

const OtpVerificationForm = (props: OtpVerificationFormProps) => {
    const { t } = useTranslation()
    const navigate = useNavigate()

    const [isSubmitting, setSubmitting] = useState<boolean>(false)
    const {
        className,
        // setMessage,
        // setOtpVerified,
        expirationTime = 120,
        phoneNumber,
        apiType,
    } = props
    const { verifiedUsername ,verifiedTwoStepSignIn } = useAuth()

    function ShowToast(value) {
        toast.push(
            <Alert
                showIcon
                className="mb-4"
                type={'danger'}
                duration={3000}
                // onClose={() => setAlertMessage('')}
            >
                {value}
            </Alert>,
        )
    }

    const { minutes, seconds } = useCountdown(expirationTime)

    const {
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<ForgotPasswordFormSchema>({
        resolver: zodResolver(validationSchema),
    })

    // verify code for sign up
    const onOtpSend = async (values: ForgotPasswordFormSchema) => {
        console.log('onOtp1', values)
        const { otp } = values
        setSubmitting(true)
        try {
            const result = await verifiedUsername({
                phoneNumber: phoneNumber,
                otpCode: otp,
            })
            // setMessage?.(result?.status)
            if (result?.status === 'success') {
                navigate('/sign-in')
            } else {
                ShowToast(t('auth.otp.wrongCode'))
            }

            setSubmitting(false)
            // setOtpVerified?.('OTP verified!')
        } catch (errors) {
            ShowToast(
                typeof errors === 'string' ? errors : 'Some error occured!',
            )
            setSubmitting(false)
        }
        setSubmitting(false)
    }
    // verify code for sign up two step auth
    const onOtpSendtosignin = async (values: ForgotPasswordFormSchema) => {
        console.log('onOtp2', values)
        const { otp } = values
        setSubmitting(true)
        try {
            const result = await verifiedTwoStepSignIn({
                username: phoneNumber,
                password: otp,
            })
            // setMessage?.(result?.status)
            if (result?.status === 'success') {
                navigate('/dashboard')
            } else {
                ShowToast(t('auth.otp.wrongCode'))
            }

            setSubmitting(false)
            // setOtpVerified?.('OTP verified!')
        } catch (errors) {
            ShowToast(
                typeof errors === 'string' ? errors : 'Some error occured!',
            )
            setSubmitting(false)
        }
        setSubmitting(false)
    }

    return (
        <div
            className={className}
            style={{
                direction: 'ltr',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'center',
            }}
        >
            <Form
                onSubmit={
                    (apiType === 'TwoStage'
                        ? handleSubmit(onOtpSendtosignin)
                        : handleSubmit(onOtpSend))
                }
            >
                <FormItem
                    invalid={Boolean(errors.otp)}
                    errorMessage={errors.otp?.message}
                >
                    <Controller
                        name="otp"
                        control={control}
                        render={({ field }) => (
                            <OtpInput
                                placeholder=""
                                inputClass="h-[58px]"
                                length={OTP_LENGTH}
                                {...field}
                            />
                        )}
                    />
                </FormItem>
                <Button
                    block
                    loading={isSubmitting}
                    variant="solid"
                    type="submit"
                >
                    {isSubmitting ? 'Verifying...' : t('auth.otp.verify')}
                </Button>
                <div className="mt-4 flex gap-1 justify-center text-right">
                    <div>
                        {minutes}:{seconds.toString().padStart(2, '0')}
                    </div>

                    <div>:زمان باقی مانده </div>
                </div>
            </Form>
        </div>
    )
}

export default OtpVerificationForm
