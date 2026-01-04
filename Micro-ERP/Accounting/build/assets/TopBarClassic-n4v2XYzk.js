import { j as jsxRuntimeExports, o as LAYOUT_TOP_BAR_CLASSIC } from './App-ru0hQtRT.js';
import { u as useResponsive, H as Header, U as UserDropdown, M as MobileNav } from './UserProfileDropdown-DMV7mhMM.js';
import { H as HorizontalNav, a as HeaderLogo } from './HorizontalNav-uGMpfpIG.js';
import { L as LayoutBase } from './LayoutBase-oz7NwVKn.js';

const TopBarClassic = ({ children }) => {
  const { larger, smaller } = useResponsive();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    LayoutBase,
    {
      type: LAYOUT_TOP_BAR_CLASSIC,
      className: "app-layout-top-bar-classic flex flex-auto flex-col min-h-screen",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-auto min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-auto min-h-screen min-w-0 relative w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Header,
          {
            container: true,
            className: "shadow-sm dark:shadow-2xl",
            headerStart: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              smaller.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(MobileNav, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(HeaderLogo, {})
            ] }),
            headerMiddle: /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: larger.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(HorizontalNav, {}) }),
            headerEnd: /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserDropdown, { hoverable: false }) })
          }
        ),
        children
      ] }) })
    }
  );
};

export { TopBarClassic as default };
