import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { j as jsxRuntimeExports } from './App-BPZVWMZL.js';

const {cloneElement} = await importShared('react');

const Split = ({ children, content, ...rest }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 h-full p-6 bg-white dark:bg-gray-800", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-no-repeat bg-cover py-6 px-16 flex-col justify-center items-center hidden lg:flex bg-primary rounded-3xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          className: "max-w-[450px] 2xl:max-w-[900px]",
          src: "/img/others/auth-split-img.png"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-[550px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-neutral", children: "The easiest way to build your admin app" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-neutral opacity-80 mx-auto mt-8 font-semibold", children: "Experience seamless project management with Ecme. Simplify your workflow, and achieve your goals efficiently with our powerful and intuitive tools." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col justify-center items-center ", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full xl:max-w-[450px] px-8 max-w-[380px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8", children: content }),
      children ? cloneElement(children, {
        ...rest
      }) : null
    ] }) })
  ] });
};

export { Split as default };
