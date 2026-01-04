import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import PasswordInput from '@/components/shared/PasswordInput'
import classNames from '@/utils/classNames'
import { useAuth } from '@/auth'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ZodType } from 'zod'
import type { CommonProps } from '@/@types/common'
import type { ReactNode } from 'react'
import useTranslation from '@/utils/hooks/useTranslation'
import { Alert, toast } from '@/components/ui'
import { useNavigate } from 'react-router'
// import CaptchaBox from './CaptchaBox'

interface SignInFormProps extends CommonProps {
    disableSubmit?: boolean
    passwordHint?: string | ReactNode
    setMessage?: (message: string) => void
}

type SignInFormSchema = {
    username: string
    password: string
}

const SignInForm = (props: SignInFormProps) => {
    const [isSubmitting, setSubmitting] = useState<boolean>(false)
    const { t } = useTranslation()
    const { disableSubmit = false, className, passwordHint } = props
    const navigate = useNavigate()

    const validationSchema: ZodType<SignInFormSchema> = z.object({
        username: z.string({
            required_error: t('auth.validation.userNameRequired'),
        }),
        password: z.string({
            required_error: t('auth.validation.passwordRequired'),
        }),
    })

    const {
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<SignInFormSchema>({
        resolver: zodResolver(validationSchema),
    })

    const { signIn } = useAuth()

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

    const onSignIn = async (values: SignInFormSchema) => {
        const { username, password } = values

        if (!disableSubmit) {
            setSubmitting(true)

            const result = await signIn({
                username,
                password,
                loginState: 'TwoStage',
            })

            //error in signin r too many code was send
            if (result?.status === 'failed' || result?.status === 'NoStock') {
                ShowToast(result?.message)
            } else if (result?.status === 'TwoStage') { //for two stage auth
               
                navigate(`/otp-verification`, {
                    state: {
                        phoneNumber: username,
                        apiType: 'TwoStage',
                    },
                })
            }
        }

        setSubmitting(false)
    }

    return (
        <div className={className}>
            <Form noValidate onSubmit={handleSubmit(onSignIn)}>
                <FormItem
                    label={t('auth.signIn.userName')}
                    invalid={Boolean(errors.username)}
                    errorMessage={errors.username?.message}
                >
                    <Controller
                        name="username"
                        control={control}
                        render={({ field }) => (
                            <Input
                                type="text"
                                placeholder={t('auth.signIn.userName')}
                                // autoComplete="tel"
                                {...field}
                            />
                        )}
                    />
                </FormItem>
                <FormItem
                    label={t('auth.signIn.password')}
                    invalid={Boolean(errors.password)}
                    errorMessage={errors.password?.message}
                    className={classNames(
                        passwordHint ? 'mb-0' : '',
                        errors.password?.message ? 'mb-8' : '',
                    )}
                >
                    <Controller
                        name="password"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => (
                            <PasswordInput
                                type="text"
                                placeholder="********"
                                autoComplete="current-password"
                                {...field}
                            />
                        )}
                    />
                </FormItem>
                {passwordHint}
                {/* <CaptchaBox /> */}
                <Button
                    block
                    loading={isSubmitting}
                    variant="solid"
                    type="submit"
                >
                    {isSubmitting
                        ? `${t('auth.signIn.registerLink')}...`
                        : t('auth.signIn.registerLink')}
                </Button>
            </Form>
        </div>
    )
}

export default SignInForm
