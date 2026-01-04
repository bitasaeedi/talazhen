import ReCAPTCHA from 'react-google-recaptcha'

export default function CaptchaBox() {
    const siteKey = import.meta.env.VITE_SITE_KEY
    return (
        <div className="flex items-center justify-center  h-30">
            <ReCAPTCHA
                sitekey={siteKey}
                onChange={(val: string | null) => console.log(val)}
            />
        </div>
    )
}
