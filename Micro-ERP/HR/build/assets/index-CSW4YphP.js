import { E as useAuth, j as jsxRuntimeExports, g as useThemeStore } from './App-BPZVWMZL.js';
import { L as Logo } from './Logo-BFEaPx3O.js';
import { I as Input, B as Button, A as Alert } from './FormContainer-kTWPSF-M.js';
import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { u as useForm, F as Form, a as FormItem, C as Controller, t, z, b as useTimeOutMessage } from './useTimeOutMessage-cf9yMghw.js';
import { A as ActionLink } from './ActionLink-C2yyP_GK.js';

const {useState} = await importShared('react');
const validationSchema = z.object({
  email: z.string({ required_error: "Please enter your email" }),
  userName: z.string({ required_error: "Please enter your name" }),
  password: z.string({ required_error: "Password Required" }),
  confirmPassword: z.string({
    required_error: "Confirm Password Required"
  })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password not match",
  path: ["confirmPassword"]
});
const SignUpForm = (props) => {
  const { disableSubmit = false, className, setMessage } = props;
  const [isSubmitting, setSubmitting] = useState(false);
  const { signUp } = useAuth();
  const {
    handleSubmit,
    formState: { errors },
    control
  } = useForm({
    resolver: t(validationSchema)
  });
  const onSignUp = async (values) => {
    const { userName, password, email } = values;
    if (!disableSubmit) {
      setSubmitting(true);
      const result = await signUp({ userName, password, email });
      if (result?.status === "failed") {
        setMessage?.(result.message);
      }
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Form, { onSubmit: handleSubmit(onSignUp), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FormItem,
      {
        label: "User name",
        invalid: Boolean(errors.userName),
        errorMessage: errors.userName?.message,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Controller,
          {
            name: "userName",
            control,
            render: ({ field }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "text",
                placeholder: "User Name",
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
      FormItem,
      {
        label: "Password",
        invalid: Boolean(errors.password),
        errorMessage: errors.password?.message,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Controller,
          {
            name: "password",
            control,
            render: ({ field }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "password",
                autoComplete: "off",
                placeholder: "Password",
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
              Input,
              {
                type: "password",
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
        children: isSubmitting ? "Creating Account..." : "Sign Up"
      }
    )
  ] }) });
};

const SignUpBase = ({
  signInUrl = "/sign-in",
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
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-1", children: "Sign Up" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold heading-text", children: "And lets get started with your free trial" })
    ] }),
    message && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { showIcon: true, className: "mb-4", type: "danger", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-all", children: message }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SignUpForm, { disableSubmit, setMessage }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Already have an account? " }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ActionLink,
        {
          to: signInUrl,
          className: "heading-text font-bold",
          themeColor: false,
          children: "Sign in"
        }
      )
    ] }) })
  ] });
};
const SignUp = () => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SignUpBase, {});
};

export { SignUpBase, SignUp as default };
