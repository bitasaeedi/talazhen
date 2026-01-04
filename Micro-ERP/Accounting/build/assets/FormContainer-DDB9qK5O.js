import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { j as jsxRuntimeExports, O as useConfig, Q as CONTROL_SIZES, c as classNames$1, ac as SIZES, U as Spinner, P as LAYOUT } from './App-ru0hQtRT.js';
import { p as HiXCircle, q as HiExclamation, r as HiInformationCircle, s as HiCheckCircle, g as classNames, m as motion, C as CloseButton, o as isNil } from './CloseButton-BAuB563Q.js';

const {useEffect: useEffect$1,useRef: useRef$1,useCallback} = await importShared('react');

function useTimeout(fn, ms = 0, enabled = true) {
  const timeout = useRef$1(void 0);
  const callback = useRef$1(fn);
  const clear = useCallback(() => {
    timeout.current && clearTimeout(timeout.current);
  }, []);
  const set = useCallback(() => {
    timeout.current && clearTimeout(timeout.current);
    if (enabled) {
      timeout.current = setTimeout(() => {
        callback.current?.();
      }, ms);
    }
  }, [ms, enabled]);
  useEffect$1(() => {
    callback.current = fn;
  }, [fn]);
  useEffect$1(() => {
    set();
    return clear;
  }, [ms, enabled, set, clear]);
  return { clear, reset: set };
}

const ICONS = {
  success: {
    color: "text-success",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HiCheckCircle, {})
  },
  info: {
    color: "text-info",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HiInformationCircle, {})
  },
  warning: {
    color: "text-warning",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HiExclamation, {})
  },
  danger: {
    color: "text-error",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HiXCircle, {})
  }
};
const StatusIcon = (props) => {
  const { type = "info", custom, iconColor } = props;
  const icon = ICONS[type];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-2xl ${iconColor || icon.color}`, children: custom || icon.icon });
};

const {useState: useState$1} = await importShared('react');
const DEFAULT_TYPE = "warning";
const TYPE_MAP = {
  success: {
    backgroundColor: "bg-success-subtle",
    titleColor: "text-success",
    textColor: "text-success",
    iconColor: "text-success",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HiCheckCircle, {})
  },
  info: {
    backgroundColor: "bg-info-subtle",
    titleColor: "text-info",
    textColor: "text-info",
    iconColor: "text-info",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HiInformationCircle, {})
  },
  warning: {
    backgroundColor: "bg-warning-subtle",
    titleColor: "text-warning",
    textColor: "text-warning",
    iconColor: "text-warning",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HiExclamation, {})
  },
  danger: {
    backgroundColor: "bg-error-subtle",
    titleColor: "text-error",
    textColor: "text-error",
    iconColor: "text-error",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HiXCircle, {})
  }
};
const TYPE_ARRAY = [
  "success",
  "danger",
  "info",
  "warning"
];
const Alert = (props) => {
  const {
    children,
    className,
    closable = true,
    customClose,
    customIcon,
    duration = 1e3,
    title = null,
    onClose,
    ref,
    showIcon = false,
    triggerByToast = true,
    ...rest
  } = props;
  const getType = () => {
    const { type: type2 = DEFAULT_TYPE } = props;
    if (TYPE_ARRAY.includes(type2)) {
      return type2;
    }
    return DEFAULT_TYPE;
  };
  const type = getType();
  const typeMap = TYPE_MAP[type];
  const [display, setDisplay] = useState$1("show");
  const { clear } = useTimeout(
    onClose,
    duration,
    duration > 0
  );
  const handleClose = (e) => {
    setDisplay("hiding");
    onClose?.(e);
    clear();
    if (!triggerByToast) {
      setTimeout(() => {
        setDisplay("hide");
      }, 400);
    }
  };
  const renderClose = () => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "cursor-pointer",
        role: "presentation",
        onClick: (e) => handleClose(e),
        children: customClose || /* @__PURE__ */ jsxRuntimeExports.jsx(
          CloseButton,
          {
            resetDefaultClass: true,
            className: "text-lg outline-hidden"
          }
        )
      }
    );
  };
  const alertClass = classNames(
    "alert",
    typeMap.backgroundColor,
    typeMap.textColor,
    !title ? "font-semibold" : "",
    closable ? "justify-between" : "",
    closable && !title ? "items-center" : "",
    !triggerByToast && "rounded-xl",
    className
  );
  if (display === "hide") {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      ref,
      className: alertClass,
      initial: { opacity: 1 },
      animate: display === "hiding" ? "exit" : "animate",
      transition: { duration: 0.25, type: "tween" },
      variants: {
        animate: {
          opacity: 1
        },
        exit: {
          opacity: 0
        }
      },
      ...rest,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: classNames(
              "flex gap-2",
              !title && children ? "items-center" : "",
              title && children ? "mt-0.5" : ""
            ),
            children: [
              showIcon && /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatusIcon,
                {
                  iconColor: typeMap.iconColor,
                  custom: customIcon,
                  type
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                title ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: classNames(
                      "font-semibold text-lg mb-1",
                      typeMap.titleColor
                    ),
                    children: title
                  }
                ) : null,
                children
              ] })
            ]
          }
        ),
        closable ? renderClose() : null
      ]
    }
  );
};

const {createContext: createContext$1,useContext: useContext$1} = await importShared('react');

const FormContext = createContext$1(null);
const FormContextProvider = FormContext.Provider;
const FormContextConsumer = FormContext.Consumer;
function useForm() {
  return useContext$1(FormContext);
}
const FormItemContext = createContext$1(null);
const FormItemContextProvider = FormItemContext.Provider;
FormItemContext.Consumer;
function useFormItem() {
  return useContext$1(FormItemContext);
}

const {createContext,useContext} = await importShared('react');

const InputGroupContext = createContext(null);
InputGroupContext.Provider;
InputGroupContext.Consumer;
function useInputGroup() {
  return useContext(InputGroupContext);
}

const {useState,useEffect,useRef} = await importShared('react');
const Input = (props) => {
  const {
    asElement: Component = "input",
    className,
    disabled,
    invalid,
    prefix,
    size,
    suffix,
    textArea,
    type = "text",
    ref,
    rows,
    style,
    unstyle = false,
    ...rest
  } = props;
  const [prefixGutter, setPrefixGutter] = useState(0);
  const [suffixGutter, setSuffixGutter] = useState(0);
  const { controlSize, direction } = useConfig();
  const formControlSize = useForm()?.size;
  const formItemInvalid = useFormItem()?.invalid;
  const inputGroupSize = useInputGroup()?.size;
  const inputSize = size || inputGroupSize || formControlSize || controlSize;
  const isInputInvalid = invalid || formItemInvalid;
  const fixControlledValue = (val) => {
    if (typeof val === "undefined" || val === null) {
      return "";
    }
    return val;
  };
  if ("value" in props) {
    rest.value = fixControlledValue(props.value);
    delete rest.defaultValue;
  }
  const inputDefaultClass = "input";
  const inputSizeClass = `input-${inputSize} ${CONTROL_SIZES[inputSize].h}`;
  const inputFocusClass = `focus:ring-primary focus-within:ring-primary focus-within:border-primary focus:border-primary`;
  const inputWrapperClass = classNames$1(
    "input-wrapper",
    prefix || suffix ? className : ""
  );
  const inputClass = classNames$1(
    inputDefaultClass,
    !textArea && inputSizeClass,
    !isInputInvalid && inputFocusClass,
    !prefix && !suffix ? className : "",
    disabled && "input-disabled",
    isInputInvalid && "input-invalid",
    textArea && "input-textarea"
  );
  const prefixNode = useRef(null);
  const suffixNode = useRef(null);
  const getAffixSize = () => {
    if (!prefixNode.current && !suffixNode.current) {
      return;
    }
    const prefixNodeWidth = prefixNode?.current?.offsetWidth;
    const suffixNodeWidth = suffixNode?.current?.offsetWidth;
    if (isNil(prefixNodeWidth) && isNil(suffixNodeWidth)) {
      return;
    }
    if (prefixNodeWidth) {
      setPrefixGutter(prefixNodeWidth);
    }
    if (suffixNodeWidth) {
      setSuffixGutter(suffixNodeWidth);
    }
  };
  useEffect(() => {
    getAffixSize();
  }, [prefix, suffix]);
  const remToPxConvertion = (pixel) => 0.0625 * pixel;
  const affixGutterStyle = () => {
    const leftGutter = `${remToPxConvertion(prefixGutter) + 1}rem`;
    const rightGutter = `${remToPxConvertion(suffixGutter) + 1}rem`;
    const gutterStyle = {};
    if (direction === "ltr") {
      if (prefix) {
        gutterStyle.paddingLeft = leftGutter;
      }
      if (suffix) {
        gutterStyle.paddingRight = rightGutter;
      }
    }
    if (direction === "rtl") {
      if (prefix) {
        gutterStyle.paddingRight = leftGutter;
      }
      if (suffix) {
        gutterStyle.paddingLeft = rightGutter;
      }
    }
    return gutterStyle;
  };
  const inputProps = {
    className: !unstyle ? inputClass : "",
    disabled,
    type,
    ref,
    ...rest
  };
  const renderTextArea = /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      style,
      rows,
      ...inputProps
    }
  );
  const renderInput = /* @__PURE__ */ jsxRuntimeExports.jsx(
    Component,
    {
      style: { ...affixGutterStyle(), ...style },
      ...inputProps
    }
  );
  const renderAffixInput = /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: inputWrapperClass, children: [
    prefix ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: prefixNode, className: "input-suffix-start", children: [
      " ",
      prefix,
      " "
    ] }) : null,
    renderInput,
    suffix ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: suffixNode, className: "input-suffix-end", children: suffix }) : null
  ] });
  const renderChildren = () => {
    if (textArea) {
      return renderTextArea;
    }
    if (prefix || suffix) {
      return renderAffixInput;
    } else {
      return renderInput;
    }
  };
  return renderChildren();
};

const radiusShape = {
  round: "rounded-xl",
  circle: "rounded-full",
  none: "rounded-none"
};
const Button = (props) => {
  const {
    asElement: Component = "button",
    active = false,
    block = false,
    children,
    className,
    clickFeedback = true,
    customColorClass,
    disabled,
    icon,
    loading = false,
    ref,
    shape = "round",
    size,
    variant = "default",
    iconAlignment = "start",
    ...rest
  } = props;
  const { controlSize, ui } = useConfig();
  const formControlSize = useForm()?.size;
  const inputGroupSize = useInputGroup()?.size;
  const defaultClass = "button";
  const sizeIconClass = "inline-flex items-center justify-center";
  const buttonSize = size || inputGroupSize || formControlSize || controlSize;
  const feedback = !ui?.button?.disableClickFeedback || clickFeedback;
  const unclickable = disabled || loading;
  const getButtonSize = () => {
    let sizeClass = "";
    switch (buttonSize) {
      case SIZES.LG:
        sizeClass = classNames(
          CONTROL_SIZES.lg.h,
          radiusShape[shape],
          icon && !children ? `${CONTROL_SIZES.lg.w} ${sizeIconClass} text-2xl` : "px-8 py-2 text-base"
        );
        break;
      case SIZES.SM:
        sizeClass = classNames(
          CONTROL_SIZES.sm.h,
          shape === "round" ? "rounded-xl" : radiusShape[shape],
          icon && !children ? `${CONTROL_SIZES.sm.w} ${sizeIconClass} text-lg` : "px-3 py-2 text-sm"
        );
        break;
      case SIZES.XS:
        sizeClass = classNames(
          CONTROL_SIZES.xs.h,
          shape === "round" ? "rounded-lg" : radiusShape[shape],
          icon && !children ? `${CONTROL_SIZES.xs.w} ${sizeIconClass} text-base` : "px-3 py-1 text-xs"
        );
        break;
      default:
        sizeClass = classNames(
          CONTROL_SIZES.md.h,
          radiusShape[shape],
          icon && !children ? `${CONTROL_SIZES.md.w} ${sizeIconClass} text-xl` : "px-5 py-2"
        );
        break;
    }
    return sizeClass;
  };
  const disabledClass = "opacity-50 cursor-not-allowed";
  const solidColor = () => {
    const btn = {
      bgColor: active ? `bg-primary-deep` : `bg-primary`,
      textColor: "text-neutral",
      hoverColor: active ? "" : `hover:bg-primary-mild`,
      activeColor: ``
    };
    return getBtnColor(btn);
  };
  const plainColor = () => {
    const btn = {
      bgColor: active ? `` : `dark:primary-mild`,
      textColor: ``,
      hoverColor: active ? "" : `hover:text-primary-mild`,
      activeColor: `dark:active:primary-mild`
    };
    return getBtnColor(btn);
  };
  const defaultColor = () => {
    const btn = {
      bgColor: active ? `bg-gray-100 border border-gray-300 dark:bg-gray-500 dark:border-gray-500` : `bg-white border border-gray-300 dark:bg-gray-700 dark:border-gray-700`,
      textColor: `text-gray-600 dark:text-gray-100`,
      hoverColor: active ? "" : `ring-primary dark:ring-white hover:border-primary dark:hover:border-white hover:ring-1 hover:text-primary dark:hover:text-white dark:hover:bg-transparent`,
      activeColor: ``
    };
    return getBtnColor(btn);
  };
  const getBtnColor = ({
    bgColor,
    hoverColor,
    activeColor,
    textColor
  }) => {
    return `${bgColor} ${unclickable ? disabledClass : hoverColor + " " + activeColor} ${textColor}`;
  };
  const btnColor = () => {
    switch (variant) {
      case "solid":
        return solidColor();
      case "plain":
        return plainColor();
      case "default":
        return defaultColor();
      default:
        return defaultColor();
    }
  };
  const classes = classNames(
    defaultClass,
    btnColor(),
    getButtonSize(),
    className,
    block ? "w-full" : "",
    feedback && !unclickable && "button-press-feedback",
    customColorClass?.({
      active,
      unclickable
    })
  );
  const handleClick = (e) => {
    const { onClick } = props;
    if (unclickable) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };
  const renderChildren = () => {
    if (loading && children) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { enableTheme: false, className: "mr-1" }),
        children
      ] });
    }
    if (icon && !children && loading) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { enableTheme: false });
    }
    if (icon && !children && !loading) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: icon });
    }
    if (icon && children && !loading) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex gap-1 items-center justify-center", children: [
        iconAlignment === "start" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children }),
        iconAlignment === "end" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: icon })
      ] });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Component,
    {
      ref,
      className: classes,
      ...rest,
      onClick: handleClick,
      children: renderChildren()
    }
  );
};

const FormContainer = (props) => {
  const { controlSize } = useConfig();
  const {
    children,
    className,
    labelWidth = 100,
    layout = LAYOUT.VERTICAL,
    size = SIZES.MD
  } = props;
  const contextValue = {
    labelWidth,
    layout,
    size: size || controlSize
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(FormContextProvider, { value: contextValue, children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormContextConsumer, { children: (context) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: classNames$1(
          "form-container",
          context?.layout,
          className
        ),
        children
      }
    );
  } }) });
};
FormContainer.displayName = "FormContainer";

export { Alert as A, Button as B, FormContainer as F, Input as I, FormItemContextProvider as a, useFormItem as b, useInputGroup as c, useForm as u };
