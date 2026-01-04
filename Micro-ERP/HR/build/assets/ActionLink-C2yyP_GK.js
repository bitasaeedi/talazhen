import { e as classNames, j as jsxRuntimeExports, b as Link } from './App-BPZVWMZL.js';

const ActionLink = (props) => {
  const {
    children,
    className,
    themeColor = true,
    to,
    reloadDocument,
    href = "",
    ...rest
  } = props;
  const classNameProps = {
    className: classNames(
      themeColor && "text-primary",
      "hover:underline",
      className
    )
  };
  return to ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to,
      reloadDocument,
      ...classNameProps,
      ...rest,
      children
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, ...classNameProps, ...rest, children });
};

export { ActionLink as A };
