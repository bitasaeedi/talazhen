import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { j as jsxRuntimeExports, R as Container } from './App-ru0hQtRT.js';

const {cloneElement} = await importShared('react');
const Simple = ({ children, content, ...rest }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-white dark:bg-gray-800", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { className: "flex flex-col flex-auto items-center justify-center min-w-0 h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-[320px] md:min-w-[400px] max-w-[400px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    content,
    children ? cloneElement(children, {
      ...rest
    }) : null
  ] }) }) }) });
};

export { Simple as default };
