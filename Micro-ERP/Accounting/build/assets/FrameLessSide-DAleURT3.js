import { j as jsxRuntimeExports, e as classNames, p as LAYOUT_FRAMELESS_SIDE } from './App-ru0hQtRT.js';
import { S as SideNav, a as SideNavToggle } from './SideNavToggle-DwDTSqAN.js';
import { u as useResponsive, H as Header, U as UserDropdown, M as MobileNav } from './UserProfileDropdown-DMV7mhMM.js';
import { L as LayoutBase } from './LayoutBase-oz7NwVKn.js';
import { u as useScrollTop } from './useScrollTop-VxIZSz7N.js';

const FrameLessGap = ({ children, className }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: classNames(className, "p-6"), children });
};

const FrameLessSide = ({ children }) => {
  const { isSticky } = useScrollTop();
  const { larger, smaller } = useResponsive();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    LayoutBase,
    {
      adaptiveCardActive: true,
      type: LAYOUT_FRAMELESS_SIDE,
      className: "app-layout-frameless-side flex flex-auto flex-col bg-gray-950",
      pageContainerReassemble: ({
        pageContainerType,
        pageBackgroundType,
        pageContainerGutterClass,
        children: children2,
        footer,
        header,
        defaultClass,
        pageContainerDefaultClass,
        PageContainerBody,
        PageContainerFooter,
        PageContainerHeader
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: classNames(
            defaultClass,
            "rounded-2xl",
            pageBackgroundType === "plain" && "bg-white dark:bg-gray-900"
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: classNames(
                  pageContainerDefaultClass,
                  pageContainerType !== "gutterless" && pageContainerGutterClass,
                  pageContainerType === "contained" && "container mx-auto",
                  !footer && "pb-0 sm:pb-0 md:pb-0"
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PageContainerHeader,
                    {
                      ...header,
                      gutterLess: pageContainerType === "gutterless"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PageContainerBody,
                    {
                      pageContainerType,
                      children: children2
                    }
                  )
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              PageContainerFooter,
              {
                footer,
                pageContainerType
              }
            )
          ]
        }
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-auto min-w-0", children: [
        larger.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(
          SideNav,
          {
            background: false,
            className: classNames("contrast-dark pt-6"),
            contentClass: "h-[calc(100vh-8rem)]",
            mode: "dark"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FrameLessGap, { className: "min-h-screen min-w-0 relative w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white dark:bg-gray-900 flex flex-col flex-1 h-full rounded-2xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Header,
            {
              className: classNames(
                "rounded-t-2xl dark:bg-gray-900",
                isSticky && "shadow-sm rounded-none!"
              ),
              headerStart: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                smaller.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(MobileNav, {}),
                larger.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(SideNavToggle, {})
              ] }),
              headerEnd: /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserDropdown, { hoverable: false }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full flex flex-auto flex-col", children })
        ] }) })
      ] })
    }
  );
};

export { FrameLessSide as default };
