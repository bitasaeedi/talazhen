import { j as jsxRuntimeExports, w as LAYOUT_CONTENT_OVERLAY, e as classNames } from './App-ru0hQtRT.js';
import { u as useResponsive, H as Header, U as UserDropdown, M as MobileNav } from './UserProfileDropdown-DMV7mhMM.js';
import { H as HorizontalNav, a as HeaderLogo } from './HorizontalNav-uGMpfpIG.js';
import { L as LayoutBase } from './LayoutBase-oz7NwVKn.js';
import { u as useScrollTop } from './useScrollTop-VxIZSz7N.js';

const ContentOverlay = ({ children }) => {
  const { isSticky } = useScrollTop();
  const { larger, smaller } = useResponsive();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    LayoutBase,
    {
      type: LAYOUT_CONTENT_OVERLAY,
      className: "app-layout-content-overlay flex flex-auto flex-col min-h-screen",
      pageContainerReassemble: ({
        children: children2,
        defaultClass,
        header,
        pageBackgroundType,
        pageContainerType,
        pageContainerGutterClass,
        footer,
        PageContainerHeader,
        PageContainerBody,
        PageContainerFooter
      }) => /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: classNames(
            defaultClass,
            "sm:px-0 px-4",
            header?.title ? "-mt-60" : "-mt-60 sm:-mt-40"
          ),
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "h-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dark container mx-auto relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              PageContainerHeader,
              {
                ...header,
                className: "mb-20",
                customeHeader: () => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  header?.title && typeof header?.title === "string" && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2", children: header.title }),
                  header?.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base text-white opacity-60", children: header.description })
                ] })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(PageContainerBody, { pageContainerType: "contained", children: [
              pageBackgroundType === "plain" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: classNames(
                    "bg-white dark:bg-gray-900 rounded-2xl",
                    pageContainerGutterClass
                  ),
                  children: children2
                }
              ) : children2,
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PageContainerFooter,
                {
                  className: "-mb-40 mt-4 md:px-0",
                  footer,
                  pageContainerType
                }
              )
            ] })
          ] })
        }
      ) }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-auto min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-auto min-h-screen min-w-0 relative w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Header,
          {
            container: true,
            className: classNames(
              "fixed",
              isSticky ? "shadow-sm dark:shadow-2xl" : "bg-transparent dark"
            ),
            wrapperClass: "px-4 md:px-0",
            headerStart: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              smaller.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(MobileNav, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                HeaderLogo,
                {
                  ...!isSticky ? { mode: "dark" } : {}
                }
              )
            ] }),
            headerMiddle: /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: larger.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(HorizontalNav, {}) }),
            headerEnd: /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserDropdown, { hoverable: false }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[400px] bg-[linear-gradient(220deg,_rgb(9,_12,_17)_10%,_#15122f_35%,_#2b1e38_55%,_#0c2239_70%,_rgb(9,_12,_17)_90%)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto h-full" }) }),
        children
      ] }) })
    }
  );
};

export { ContentOverlay as default };
