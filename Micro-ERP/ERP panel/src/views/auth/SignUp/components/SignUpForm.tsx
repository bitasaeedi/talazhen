import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import Alert from '@/components/ui/Alert'
import { useAuth } from '@/auth'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ZodType } from 'zod'
import type { CommonProps } from '@/@types/common'
import useTranslation from '@/utils/hooks/useTranslation'
import { toast } from '@/components/ui'
import { useNavigate } from 'react-router'
import { PasswordInput } from '@/components/shared'

interface SignUpFormProps extends CommonProps {
    disableSubmit?: boolean
}

type SignUpFormSchema = {
    fullName: string
    username: string
    email?: string
    password: string
    confirmPassword: string
}

const SignUpForm = (props: SignUpFormProps) => {
    const { disableSubmit = false, className } = props
    const { t } = useTranslation()

    const navigate = useNavigate()

    const [isSubmitting, setSubmitting] = useState<boolean>(false)
    const [alertType, setAlertType] = useState<'success' | 'danger'>('success')

    const { signUp, generateAuthCode } = useAuth()

    function ShowToast(value) {
        toast.push(
            <Alert
                showIcon
                className="mb-4"
                type={alertType}
                duration={3000}
                // onClose={() => setAlertMessage('')}
            >
                {value}
            </Alert>,
        )
    }

    // Create validation schema with translations
    const validationSchema: ZodType<SignUpFormSchema> = z
        .object({
            fullName: z.string({
                required_error: t('auth.validation.fullNameRequired'),
            }),
            username: z
                .string({
                    required_error: t(
                        'auth.validation.userNameRequired' ),
                })
                .regex(
                    /^0\d{10}$/,
                    t('auth.validation.userNameInvalid'),
                ),
            email: z
                .string()
                .email(t('auth.validation.emailInvalid'))
                .optional(),
            password: z.string({
                required_error: t('auth.validation.passwordRequired'),
            }),
            // .min(8, t('auth.validation.passwordMinLength'))
            // .regex(/[A-Z]/, t('auth.validation.passwordUpperCase'))
            // .regex(/[0-9]/, t('auth.validation.passwordNumber'))
            // .regex(/[^A-Za-z0-9]/, t('auth.validation.passwordSpecialChar'))
            confirmPassword: z.string({
                required_error: t(
                    'auth.validation.confirmPasswordRequired',
                ),
            }),
        })
        .refine((data) => data.password === data.confirmPassword, {
            message: t('auth.validation.passwordMismatch'),
            path: ['confirmPassword'],
        })

    const {
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<SignUpFormSchema>({
        resolver: zodResolver(validationSchema),
    })

    const onSignUp = async (values: SignUpFormSchema) => {
        const { username, password, email, fullName, confirmPassword } = values

        if (!disableSubmit) {
            setSubmitting(true)

            const result = await signUp({
                username,
                password,
                email,
                fullName,
                confirmPassword,
            })

            console.log(result)

            if (result?.status === 'failed' || result?.status === 'Duplicate') {
                setAlertType('danger')
                ShowToast(result?.message)
            } else if (result?.status === 'VerifiedUsername') {
                // send code and then Navigate to OTP verification with expiration time
                const otpResult = await generateAuthCode({
                    phoneNumber: username,
                })
                navigate(`/otp-verification`, {
                    state: {
                        expirationTime: otpResult?.expirationTime || 120,
                        phoneNumber: username,
                    },
                })
            } else if (result?.status === 'Success') {
                // Navigate to OTP verification with expiration time
                navigate(`/otp-verification`, {
                    state: {
                        expirationTime: result?.expirationTime || 120,
                        phoneNumber: username,
                    },
                })
            }
            setSubmitting(false)
        }
    }

    return (
        <div className={className}>
            <Form onSubmit={handleSubmit(onSignUp)}>
                <div className="grid grid-cols-2 gap-x-8">
                    {/* full name */}
                    <FormItem
                        label={t('auth.signUp.fullname')}
                        invalid={Boolean(errors.fullName)}
                        errorMessage={errors.fullName?.message}
                    >
                        <Controller
                            name="fullName"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    type="text"
                                    placeholder={t('auth.signUp.fullname')}
                                    autoComplete="name"
                                    {...field}
                                />
                            )}
                        />
                    </FormItem>

                    {/* username or phone */}
                    <FormItem
                        label={t('auth.signUp.userName')}
                        invalid={Boolean(errors.username)}
                        errorMessage={errors.username?.message}
                    >
                        <Controller
                            name="username"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    type="tel"
                                    // autoComplete="tel"
                                    placeholder="09......."
                                    {...field}
                                />
                            )}
                        />
                    </FormItem>

                    {/* email */}
                    <FormItem
                        label={t('auth.signUp.email')}
                        invalid={Boolean(errors.email)}
                        errorMessage={errors.email?.message}
                    >
                        <Controller
                            name="email"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    type="email"
                                    autoComplete="email"
                                    placeholder={t('auth.signUp.email')}
                                    {...field}
                                />
                            )}
                        />
                    </FormItem>

                    {/* password */}
                    <FormItem
                        label={t('auth.signUp.password')}
                        invalid={Boolean(errors.password)}
                        errorMessage={errors.password?.message}
                    >
                        <Controller
                            name="password"
                            control={control}
                            render={({ field }) => (
                                <PasswordInput
                                    type="text"
                                    placeholder={t('auth.signUp.password')}
                                    autoComplete="new-password"
                                    {...field}
                                    
                                />
                            )}
                        />
                    </FormItem>

                    {/* confirm password */}
                    <FormItem
                        label={t('auth.signUp.confirmPassword')}
                        invalid={Boolean(errors.confirmPassword)}
                        errorMessage={errors.confirmPassword?.message}
                    >
                        <Controller
                            name="confirmPassword"
                            control={control}
                            render={({ field }) => (
                                <PasswordInput
                                    type="text"
                                    placeholder={t(
                                        'auth.signUp.confirmPassword',
                                    )}
                                    autoComplete="new-password"
                                    {...field}
                                />
                            )}
                        />
                    </FormItem>
                </div>

                {/* submit btn */}
                <Button
                    block
                    loading={isSubmitting}
                    variant="solid"
                    type="submit"
                    className="mt-1.5"
                >
                    {isSubmitting ? '...' : t('auth.signUp.submitButton')}
                </Button>
            </Form>
        </div>
    )
}

export default SignUpForm
