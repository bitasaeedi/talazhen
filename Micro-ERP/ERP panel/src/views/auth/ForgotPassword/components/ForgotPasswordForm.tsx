import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import { apiForgotPassword } from '@/services/AuthService'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ZodType } from 'zod'

import useTranslation from '@/utils/hooks/useTranslation'
import { Alert, toast } from '@/components/ui'

// interface ForgotPasswordFormProps extends CommonProps {
//     phoneNumberSent?: boolean
//     setphoneNumberSent?: (compplete: boolean) => void
//     setMessage?: (message: string) => void
// }

type ForgotPasswordFormSchema = {
    phoneNumber: string
}

const validationSchema: ZodType<ForgotPasswordFormSchema> = z.object({
    phoneNumber: z.string().min(5),
})

const ForgotPasswordForm = () => {
    const [isSubmitting, setSubmitting] = useState<boolean>(false)

    const { t } = useTranslation()
    // const { children } = props

    const {
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<ForgotPasswordFormSchema>({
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
    const onForgotPassword = async (values: ForgotPasswordFormSchema) => {
        const { phoneNumber } = values
        console.log('pas');
        
        try {
            const resp = await apiForgotPassword<boolean>({ phoneNumber })
            if (resp) {
                setSubmitting(false)
                // setphoneNumberSent?.(true)
            }
        } catch (errors) {
            ShowToast(
                typeof errors === 'string' ? errors : 'Some error occured!',
            )
            setSubmitting(false)
        }

        setSubmitting(false)
    }

    return (
        <div>
             
                <Form onSubmit={handleSubmit(onForgotPassword)}>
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
                                    autoComplete="username"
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
                            ? 'در حا...'
                            : t('auth.forgotPassword.confirm')}
                    </Button>
                </Form>
        </div>
    )
}

export default ForgotPasswordForm
