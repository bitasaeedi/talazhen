import Logo from '@/components/template/Logo'
import SignInForm from './components/SignInForm'
// import OauthSignIn from './components/OauthSignIn'
import ActionLink from '@/components/shared/ActionLink'
import { useThemeStore } from '@/store/themeStore'
import useTranslation from '@/utils/hooks/useTranslation'

type SignInProps = {
    signUpUrl?: string
    forgotPassword?:string
    disableSubmit?: boolean
}

export const SignInBase = ({
     signUpUrl = '/sign-up',
     forgotPassword="/forgot-password",
    disableSubmit,
}: SignInProps) => {
    const { t } = useTranslation()
    const mode = useThemeStore((state) => state.mode)

    return (
        <>
            <div className="mb-8">
                <Logo
                    type="streamline"
                    mode={mode}
                    imgClass="mx-auto"
                    logoWidth={60}
                />
            </div>
            <div className="mb-10">
                <h2 className="mb-2">{t('auth.signIn.welcomeTitle')}</h2>
                <p className="font-semibold heading-text">
                {t('auth.signIn.welcomeSubtitle')}
                </p>
            </div>

            <SignInForm
                disableSubmit={disableSubmit}
                // setMessage={setMessage}
                passwordHint={
                    <div className="mb-7 mt-2 flex justify-between">
                        <ActionLink
                            to={forgotPassword}
                            className="font-semibold text-xs heading-text mt-2 underline"
                            themeColor={false}
                        >
                          {t('auth.signIn.forgotPassword')}
                        </ActionLink>
                        <ActionLink
                            to={signUpUrl}
                            className="font-semibold text-xs heading-text mt-2 underline block"
                            themeColor={false}
                        >
                       {t('auth.signIn.newUser')}
                        </ActionLink>
                    </div>
                }
            />

            {/* sign in with google */}
            {/* <div className="mt-8">
                <div className="flex items-center gap-2 mb-6">
                    <div className="border-t border-gray-200 dark:border-gray-800 flex-1 mt-[1px]" />
                    <p className="font-semibold heading-text">
                        یا ادامه دهید با
                    </p>
                    <div className="border-t border-gray-200 dark:border-gray-800 flex-1 mt-[1px]" />
                </div>
                <OauthSignIn
                    disableSubmit={disableSubmit}
                    setMessage={setMessage}
                />
            </div>


            <div>
                <div className="mt-6 text-center">
                    <span>{`هنوز حساب کاربری ندارید؟`} </span>
                    <ActionLink
                        to={signUpUrl}
                        className="heading-text font-bold"
                        themeColor={false}
                    >
                        ثبت‌نام
                    </ActionLink>
                </div>
            </div> */}
        </>
    )
}

const SignIn = () => {
    return <SignInBase />
}

export default SignIn
