import { j as jsxRuntimeExports, c as classNames, J as APP_NAME } from './App-ru0hQtRT.js';

const LOGO_SRC_PATH = "/img/logo/";
const Logo = (props) => {
  const {
    type = "full",
    mode = "light",
    className,
    imgClass,
    style,
    logoWidth = "auto"
  } = props;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: classNames("logo", className),
      style: {
        ...style,
        ...{ width: logoWidth }
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          className: imgClass,
          src: `${LOGO_SRC_PATH}logo-${mode}-${type}.png`,
          alt: `${APP_NAME} logo`
        }
      )
    }
  );
};

export { Logo as L };
