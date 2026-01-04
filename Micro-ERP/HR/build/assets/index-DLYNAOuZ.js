import { E as useAuth, j as jsxRuntimeExports, e as classNames, g as useThemeStore } from './App-BPZVWMZL.js';
import { L as Logo } from './Logo-BFEaPx3O.js';
import { I as Input, B as Button, A as Alert } from './FormContainer-kTWPSF-M.js';
import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { u as useForm, F as Form, a as FormItem, C as Controller, t, z, b as useTimeOutMessage } from './useTimeOutMessage-cf9yMghw.js';
import { P as PasswordInput } from './PasswordInput-9ErV2W0P.js';
import { A as ActionLink } from './ActionLink-C2yyP_GK.js';

const {useState} = await importShared('react');
const validationSchema = z.object({
  email: z.string({ required_error: "لطفا ایمیل خود را وارد کنید" }).min(1, { message: "لطفا ایمیل خود را وارد کنید" }).email("فرمت ایمیل نادرست است"),
  password: z.string({ required_error: "لطفا رمز عبور خود را وارد کنید" }).min(1, { message: "لطفا رمز عبور خود را وارد کنید" })
});
const SignInForm = (props) => {
  const [isSubmitting, setSubmitting] = useState(false);
  const { disableSubmit = false, className, setMessage, passwordHint } = props;
  const {
    handleSubmit,
    formState: { errors },
    control
  } = useForm({
    defaultValues: {
      email: "admin-01@ecme.com",
      password: "123Qwe"
    },
    resolver: t(validationSchema)
  });
  const { signIn } = useAuth();
  const onSignIn = async (values) => {
    const { email, password } = values;
    if (!disableSubmit) {
      setSubmitting(true);
      const result = await signIn({ email, password });
      if (result?.status === "failed") {
        setMessage?.(result.message);
      }
    }
    setSubmitting(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Form, { noValidate: true, onSubmit: handleSubmit(onSignIn), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FormItem,
      {
        label: "ایمیل",
        invalid: Boolean(errors.email),
        errorMessage: errors.email?.message,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Controller,
          {
            name: "email",
            control,
            render: ({ field }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "email",
                placeholder: "-------@gmail.com",
                autoComplete: "off",
                ...field
              }
            )
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FormItem,
      {
        label: "پسورد",
        invalid: Boolean(errors.password),
        errorMessage: errors.password?.message,
        className: classNames(
          passwordHint ? "mb-0" : "",
          errors.password?.message ? "mb-8" : ""
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Controller,
          {
            name: "password",
            control,
            rules: { required: true },
            render: ({ field }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              PasswordInput,
              {
                type: "text",
                placeholder: "********",
                autoComplete: "off",
                ...field
              }
            )
          }
        )
      }
    ),
    passwordHint,
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        block: true,
        loading: isSubmitting,
        variant: "solid",
        type: "submit",
        children: isSubmitting ? "Signing in..." : "Sign In"
      }
    )
  ] }) });
};

const SignInBase = ({
  // signUpUrl = '/sign-up',
  otpVerificationURl = "/otp-verification",
  disableSubmit
}) => {
  const [message, setMessage] = useTimeOutMessage();
  const mode = useThemeStore((state) => state.mode);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Logo,
      {
        type: "streamline",
        mode,
        imgClass: "mx-auto",
        logoWidth: 60
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2", children: "خوش آمدید!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold heading-text", children: "لطفاً اطلاعات کاربری خود را برای ورود وارد کنید!" })
    ] }),
    message && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { showIcon: true, className: "mb-4", type: "danger", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-all", children: message }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SignInForm,
      {
        disableSubmit,
        setMessage,
        passwordHint: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-7 mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          ActionLink,
          {
            to: otpVerificationURl,
            className: "font-semibold heading-text mt-2 underline",
            themeColor: false,
            children: "ورود با کد یکبار مصرف"
          }
        ) })
      }
    )
  ] });
};
const SignIn = () => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SignInBase, {});
};

export { SignInBase, SignIn as default };
