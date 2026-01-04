import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { j as jsxRuntimeExports, K as apiForgotPassword, M as useNavigate } from './App-BPZVWMZL.js';
import { I as Input, B as Button, A as Alert } from './FormContainer-kTWPSF-M.js';
import { A as ActionLink } from './ActionLink-C2yyP_GK.js';
import { u as useForm, F as Form, a as FormItem, C as Controller, t, z, b as useTimeOutMessage } from './useTimeOutMessage-cf9yMghw.js';

const {useState: useState$1} = await importShared('react');
const validationSchema = z.object({
  email: z.string().email().min(5)
});
const ForgotPasswordForm = (props) => {
  const [isSubmitting, setSubmitting] = useState$1(false);
  const { className, setMessage, setEmailSent, emailSent, children } = props;
  const {
    handleSubmit,
    formState: { errors },
    control
  } = useForm({
    resolver: t(validationSchema)
  });
  const onForgotPassword = async (values) => {
    const { email } = values;
    try {
      const resp = await apiForgotPassword({ email });
      if (resp) {
        setSubmitting(false);
        setEmailSent?.(true);
      }
    } catch (errors2) {
      setMessage?.(
        typeof errors2 === "string" ? errors2 : "Some error occured!"
      );
      setSubmitting(false);
    }
    setSubmitting(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, children: !emailSent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Form, { onSubmit: handleSubmit(onForgotPassword), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FormItem,
      {
        label: "Email",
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
                placeholder: "Email",
                autoComplete: "off",
                ...field
              }
            )
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        block: true,
        loading: isSubmitting,
        variant: "solid",
        type: "submit",
        children: isSubmitting ? "Submiting..." : "Submit"
      }
    )
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children }) });
};

const {useState} = await importShared('react');
const ForgotPasswordBase = ({
  signInUrl = "/sign-in"
}) => {
  const [emailSent, setEmailSent] = useState(false);
  const [message, setMessage] = useTimeOutMessage();
  const navigate = useNavigate();
  const handleContinue = () => {
    navigate(signInUrl);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6", children: emailSent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2", children: "Check your email" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold heading-text", children: "We have sent a password recovery to your email" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2", children: "Forgot Password" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold heading-text", children: "Please enter your email to receive a verification code" })
    ] }) }),
    message && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { showIcon: true, className: "mb-4", type: "danger", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-all", children: message }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ForgotPasswordForm,
      {
        emailSent,
        setMessage,
        setEmailSent,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            block: true,
            variant: "solid",
            type: "button",
            onClick: handleContinue,
            children: "Continue"
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Back to " }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ActionLink,
        {
          to: signInUrl,
          className: "heading-text font-bold",
          themeColor: false,
          children: "Sign in"
        }
      )
    ] })
  ] });
};
const ForgotPassword = () => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ForgotPasswordBase, {});
};

export { ForgotPasswordBase, ForgotPassword as default };
