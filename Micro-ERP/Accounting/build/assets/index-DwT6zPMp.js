import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { j as jsxRuntimeExports, N as apiResetPassword, M as useNavigate } from './App-ru0hQtRT.js';
import { B as Button, A as Alert } from './FormContainer-DDB9qK5O.js';
import { A as ActionLink } from './ActionLink-C5uS1X4L.js';
import { u as useForm, F as Form, a as FormItem, C as Controller, t, z, b as useTimeOutMessage } from './useTimeOutMessage-BkCoMEDj.js';
import { P as PasswordInput } from './PasswordInput-DokMVgl8.js';

const {useState: useState$1} = await importShared('react');
const validationSchema = z.object({
  newPassword: z.string({ required_error: "Please enter your password" }),
  confirmPassword: z.string({
    required_error: "Confirm Password Required"
  })
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Your passwords do not match",
  path: ["confirmPassword"]
});
const ResetPasswordForm = (props) => {
  const [isSubmitting, setSubmitting] = useState$1(false);
  const { className, setMessage, setResetComplete, resetComplete, children } = props;
  const {
    handleSubmit,
    formState: { errors },
    control
  } = useForm({
    resolver: t(validationSchema)
  });
  const onResetPassword = async (values) => {
    const { newPassword } = values;
    try {
      const resp = await apiResetPassword({
        password: newPassword
      });
      if (resp) {
        setSubmitting(false);
        setResetComplete?.(true);
      }
    } catch (errors2) {
      setMessage?.(
        typeof errors2 === "string" ? errors2 : "Failed to reset password"
      );
      setSubmitting(false);
    }
    setSubmitting(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, children: !resetComplete ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Form, { onSubmit: handleSubmit(onResetPassword), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FormItem,
      {
        label: "Password",
        invalid: Boolean(errors.newPassword),
        errorMessage: errors.newPassword?.message,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Controller,
          {
            name: "newPassword",
            control,
            render: ({ field }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              PasswordInput,
              {
                autoComplete: "off",
                placeholder: "••••••••••••",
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
        label: "Confirm Password",
        invalid: Boolean(errors.confirmPassword),
        errorMessage: errors.confirmPassword?.message,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Controller,
          {
            name: "confirmPassword",
            control,
            render: ({ field }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              PasswordInput,
              {
                autoComplete: "off",
                placeholder: "Confirm Password",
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
const ResetPasswordBase = ({
  signInUrl = "/sign-in"
}) => {
  const [resetComplete, setResetComplete] = useState(false);
  const [message, setMessage] = useTimeOutMessage();
  const navigate = useNavigate();
  const handleContinue = () => {
    navigate(signInUrl);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6", children: resetComplete ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-1", children: "Reset done" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold heading-text", children: "Your password has been successfully reset" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-1", children: "Set new password" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold heading-text", children: "Your new password must different to previos password" })
    ] }) }),
    message && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { showIcon: true, className: "mb-4", type: "danger", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-all", children: message }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ResetPasswordForm,
      {
        resetComplete,
        setMessage,
        setResetComplete,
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
const ResetPassword = () => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ResetPasswordBase, {});
};

export { ResetPasswordBase, ResetPassword as default };
