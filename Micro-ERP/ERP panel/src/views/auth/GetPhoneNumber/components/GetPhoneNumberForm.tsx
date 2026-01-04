import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ZodType } from 'zod'
import { useAuth } from '@/auth'
import useTranslation from '@/utils/hooks/useTranslation'
import { Alert, toast } from '@/components/ui'
import { useNavigate } from 'react-router'

// interface ForgotPasswordFormProps extends CommonProps {
//     phoneNumberSent?: boolean
//     setphoneNumberSent?: (compplete: boolean) => void
//     setMessage?: (message: string) => void
// }

type GetPhoneNumberFormSchema = {
    phoneNumber: string
}

const validationSchema: ZodType<GetPhoneNumberFormSchema> = z.object({
    phoneNumber: z.string().min(5),
})

const GetPhoneNumberForm = () => {
    const [isSubmitting, setSubmitting] = useState<boolean>(false)
    const { signIn } = useAuth()
    const navigate = useNavigate()
    const { t } = useTranslation()
    // const { children } = props

    const {
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<GetPhoneNumberFormSchema>({
        resolver: zodResolver(validationSchema),
    })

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

    const onSendPhoneNumber = async (values: GetPhoneNumberFormSchema) => {
        const { phoneNumber } = values
        
            setSubmitting(true)

            const result = await signIn({
                username: phoneNumber,
                loginState: 'SingleStageLoginWithCode',
            })

            //error in signin r too many code was send
            if (result?.status === 'failed' || result?.status === 'NoStock') {
                ShowToast(result?.message)
            } else if (result?.status === 'TwoStage'||result?.status === 'SingleStageLoginWithCode') { //for two stage auth
               
                navigate(`/otp-verification`, {
                    state: {
                        phoneNumber: phoneNumber,
                        apiType: 'TwoStage',
                    },
                })
            }

        setSubmitting(false)
    }

    return (
        <div>
             
                <Form onSubmit={handleSubmit(onSendPhoneNumber)}>
                    <FormItem
                        label={t('auth.forgotPassword.phoneNumber')}
                        invalid={Boolean(errors.phoneNumber)}
                        errorMessage={errors.phoneNumber?.message}
                    >
                        <Controller
                            name="phoneNumber"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    type="tel"
                                    placeholder="09........."
                                    // autoComplete="username"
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
                        {isSubmitting
                            ? `${t('auth.getPhoneNumber.continue')}...`
                            : t('auth.getPhoneNumber.continue')}
                    </Button>
                </Form>
        </div>
    )
}

export default GetPhoneNumberForm
