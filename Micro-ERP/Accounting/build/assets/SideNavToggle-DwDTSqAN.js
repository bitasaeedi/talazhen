import { g as useThemeStore, h as useRouteKeyStore, k as useSessionUser, j as jsxRuntimeExports, e as classNames, q as SIDE_NAV_COLLAPSED_WIDTH, r as SIDE_NAV_WIDTH, b as Link, H as HEADER_HEIGHT, d as appConfig, S as SIDE_NAV_CONTENT_GUTTER, s as LOGO_X_GUTTER } from './App-ru0hQtRT.js';
import { S as ScrollBar } from './ScrollBar-BrCBN9pM.js';
import { L as Logo } from './Logo-BYMzsSpg.js';
import { V as VerticalMenuContent } from './VerticalMenuContent-h4yWtSgA.js';
import { c as navigationConfig, w as withHeaderItem, u as useResponsive, d as NavToggle } from './UserProfileDropdown-DMV7mhMM.js';

const sideNavStyle = {
  width: SIDE_NAV_WIDTH,
  minWidth: SIDE_NAV_WIDTH
};
const sideNavCollapseStyle = {
  width: SIDE_NAV_COLLAPSED_WIDTH,
  minWidth: SIDE_NAV_COLLAPSED_WIDTH
};
const SideNav = ({
  translationSetup = appConfig.activeNavTranslation,
  background = true,
  className,
  contentClass,
  mode
}) => {
  const defaultMode = useThemeStore((state) => state.mode);
  const direction = useThemeStore((state) => state.direction);
  const sideNavCollapse = useThemeStore(
    (state) => state.layout.sideNavCollapse
  );
  const currentRouteKey = useRouteKeyStore((state) => state.currentRouteKey);
  const userAuthority = useSessionUser((state) => state.user.authority);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: sideNavCollapse ? sideNavCollapseStyle : sideNavStyle,
      className: classNames(
        "side-nav",
        background && "side-nav-bg",
        !sideNavCollapse && "side-nav-expand",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: appConfig.entryPathHome,
            className: "side-nav-header flex flex-col justify-center",
            style: { height: HEADER_HEIGHT },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Logo,
              {
                imgClass: "max-h-10",
                mode: mode || defaultMode,
                type: sideNavCollapse ? "streamline" : "full",
                className: classNames(
                  sideNavCollapse && "ltr:ml-[11.5px] ltr:mr-[11.5px]",
                  sideNavCollapse ? SIDE_NAV_CONTENT_GUTTER : LOGO_X_GUTTER
                )
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: classNames("side-nav-content", contentClass), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollBar, { style: { height: "100%" }, direction, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          VerticalMenuContent,
          {
            collapsed: sideNavCollapse,
            navigationTree: navigationConfig,
            routeKey: currentRouteKey,
            direction,
            translationSetup,
            userAuthority: userAuthority || []
          }
        ) }) })
      ]
    }
  );
};

const _SideNavToggle = ({ className }) => {
  const { layout, setSideNavCollapse } = useThemeStore((state) => state);
  const sideNavCollapse = layout.sideNavCollapse;
  const { larger } = useResponsive();
  const onCollapse = () => {
    setSideNavCollapse(!sideNavCollapse);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: larger.md && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, role: "button", onClick: onCollapse, children: /* @__PURE__ */ jsxRuntimeExports.jsx(NavToggle, { className: "text-2xl", toggled: sideNavCollapse }) }) });
};
const SideNavToggle = withHeaderItem(_SideNavToggle);

export { SideNav as S, SideNavToggle as a };
