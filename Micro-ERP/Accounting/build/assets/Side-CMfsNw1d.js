import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { j as jsxRuntimeExports } from './App-ru0hQtRT.js';

const {cloneElement} = await importShared('react');

const Side = ({ children, ...rest }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full p-6 bg-white dark:bg-gray-800", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: " flex flex-col justify-center items-center flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full xl:max-w-[450px] px-8 max-w-[380px]", children: children ? cloneElement(children, {
      ...rest
    }) : null }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-6 px-10 lg:flex flex-col flex-1 justify-between hidden rounded-3xl items-end relative xl:max-w-[520px] 2xl:max-w-[720px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: "/img/others/auth-side-bg.png",
        className: "absolute h-full w-full top-0 left-0 rounded-3xl"
      }
    ) })
  ] });
};

export { Side as default };
