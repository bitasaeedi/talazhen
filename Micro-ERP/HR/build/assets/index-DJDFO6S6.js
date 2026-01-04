import { j as jsxRuntimeExports, e as classNames } from './App-BPZVWMZL.js';
import { I as Input, B as Button, A as Alert } from './FormContainer-kTWPSF-M.js';
import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { u as useForm, F as Form, a as FormItem, C as Controller, t, z, b as useTimeOutMessage } from './useTimeOutMessage-cf9yMghw.js';

const {useEffect,useState: useState$1,useRef} = await importShared('react');
const OTPInput = ({
  length = 6,
  value = "",
  onChange,
  disabled = false,
  className = "",
  inputClass,
  autoFocus = false,
  placeholder,
  invalid = false
}) => {
  const [_, setActiveInput] = useState$1(0);
  const inputRefs = useRef([]);
  useEffect(() => {
    inputRefs.current = Array(length).fill(null).map((_2, i) => inputRefs.current[i] || null);
  }, [length]);
  const handleChange = (e, index) => {
    const newValue = e.target.value;
    if (newValue.length > 1) return;
    const newOTPValue = value.slice(0, index) + newValue + value.slice(index + 1);
    onChange?.(newOTPValue);
    if (newValue && index < length - 1) {
      setActiveInput(index + 1);
      inputRefs.current[index + 1]?.focus();
    }
  };
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (value[index]) {
        const newOTPValue = value.slice(0, index) + "" + value.slice(index + 1);
        onChange?.(newOTPValue);
      } else if (index > 0) {
        setActiveInput(index - 1);
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      setActiveInput(index - 1);
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      e.preventDefault();
      setActiveInput(index + 1);
      inputRefs.current[index + 1]?.focus();
    }
  };
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").slice(0, length);
    if (pastedData.match(/^[0-9]+$/)) {
      onChange?.(pastedData.padEnd(length, ""));
    }
  };
  const setRef = (index) => (ref) => {
    inputRefs.current[index] = ref;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex gap-2 ${className}`, children: Array(length).fill(null).map((_2, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Input,
    {
      ref: setRef(index),
      className: classNames(
        "text-center text-lg h-[58px] w-[58px]",
        inputClass
      ),
      type: "text",
      inputMode: "numeric",
      pattern: "[0-9]*",
      maxLength: 1,
      value: value[index] || "",
      disabled,
      autoFocus: autoFocus && index === 0,
      placeholder,
      "aria-label": `Digit ${index + 1} of ${length}`,
      invalid,
      onChange: (e) => handleChange(
        e,
        index
      ),
      onKeyDown: (e) => handleKeyDown(
        e,
        index
      ),
      onPaste: handlePaste,
      onFocus: () => setActiveInput(index)
    },
    index
  )) });
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const {useState} = await importShared('react');
const OTP_LENGTH = 6;
const validationSchema = z.object({
  otp: z.string().min(OTP_LENGTH, { message: "Please enter a valid OTP" })
});
const OtpVerificationForm = (props) => {
  const [isSubmitting, setSubmitting] = useState(false);
  const { className, setMessage, setOtpVerified } = props;
  const {
    handleSubmit,
    formState: { errors },
    control
  } = useForm({
    resolver: t(validationSchema)
  });
  const onOtpSend = async (values) => {
    const { otp } = values;
    setSubmitting(true);
    try {
      await sleep(1e3);
      setSubmitting(false);
      setOtpVerified?.("OTP verified!");
    } catch (errors2) {
      setMessage?.(
        typeof errors2 === "string" ? errors2 : "Some error occured!"
      );
      setSubmitting(false);
    }
    console.log("otp", otp);
    setSubmitting(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Form, { onSubmit: handleSubmit(onOtpSend), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FormItem,
      {
        invalid: Boolean(errors.otp),
        errorMessage: errors.otp?.message,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Controller,
          {
            name: "otp",
            control,
            render: ({ field }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              OTPInput,
              {
                placeholder: "",
                inputClass: "h-[58px]",
                length: OTP_LENGTH,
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
        children: isSubmitting ? "Verifying..." : "Verify OTP"
      }
    )
  ] }) });
};

const OtpVerificationBase = () => {
  const [otpVerified, setOtpVerified] = useTimeOutMessage();
  const [otpResend, setOtpResend] = useTimeOutMessage();
  const [message, setMessage] = useTimeOutMessage();
  const handleResendOtp = async () => {
    try {
      await sleep(500);
      setOtpResend("We have sent you One Time Password.");
    } catch (errors) {
      setMessage?.(
        typeof errors === "string" ? errors : "Some error occured!"
      );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2", children: "OTP Verification" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold heading-text", children: "We have sent you One Time Password to your email." })
    ] }),
    message && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { showIcon: true, className: "mb-4", type: "danger", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-all", children: message }) }),
    otpResend && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { showIcon: true, className: "mb-4", type: "info", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-all", children: otpResend }) }),
    otpVerified && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { showIcon: true, className: "mb-4", type: "success", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-all", children: otpVerified }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      OtpVerificationForm,
      {
        setMessage,
        setOtpVerified
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Din't receive OTP? " }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "heading-text font-bold underline",
          onClick: handleResendOtp,
          children: "Resend OTP"
        }
      )
    ] })
  ] });
};
const OtpVerification = () => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(OtpVerificationBase, {});
};

export { OtpVerificationBase, OtpVerification as default };
