import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { j as jsxRuntimeExports } from './App-ru0hQtRT.js';
import { I as Input } from './FormContainer-DDB9qK5O.js';
import { e as HiOutlineEyeOff, f as HiOutlineEye } from './CloseButton-BAuB563Q.js';

const {useState} = await importShared('react');
const PasswordInput = (props) => {
  const { onVisibleChange, ref, ...rest } = props;
  const [pwInputType, setPwInputType] = useState("password");
  const onPasswordVisibleClick = (e) => {
    e.preventDefault();
    const nextValue = pwInputType === "password" ? "text" : "password";
    setPwInputType(nextValue);
    onVisibleChange?.(nextValue === "text");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Input,
    {
      ...rest,
      ref,
      type: pwInputType,
      suffix: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "cursor-pointer select-none text-xl",
          role: "button",
          onClick: onPasswordVisibleClick,
          children: pwInputType === "password" ? /* @__PURE__ */ jsxRuntimeExports.jsx(HiOutlineEyeOff, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(HiOutlineEye, {})
        }
      )
    }
  );
};

export { PasswordInput as P };
