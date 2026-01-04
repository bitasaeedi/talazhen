import { i as isEmpty, j as jsxRuntimeExports, b as Link, H as HEADER_HEIGHT, d as appConfig, S as SIDE_NAV_CONTENT_GUTTER, e as classNames, D as DIR_LTR, f as DIR_RTL, g as useThemeStore, h as useRouteKeyStore, k as useSessionUser, l as SPLITTED_SIDE_NAV_MINI_WIDTH, m as STACKED_SIDE_NAV_SECONDARY_WIDTH, n as LAYOUT_STACKED_SIDE } from './App-BPZVWMZL.js';
import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { L as Logo } from './Logo-BFEaPx3O.js';
import { M as Menu } from './index-CTv43QlI.js';
import { S as ScrollBar } from './ScrollBar-DeODEps_.js';
import { a as useMenuActive, N as NAV_ITEM_TYPE_ITEM, A as AuthorityCheck, n as navigationIcon, b as useTranslation, u as useResponsive, c as navigationConfig, H as Header, U as UserDropdown, M as MobileNav } from './UserProfileDropdown-BD3BKRXH.js';
import { V as VerticalMenuContent } from './VerticalMenuContent-DJL7dcxn.js';
import { a as HiOutlineArrowSmLeft, b as HiOutlineArrowSmRight } from './CloseButton-CFHxwBGd.js';
import { L as LayoutBase } from './LayoutBase-DIWzJmBK.js';

const {useEffect} = await importShared('react');
const StackedSideNavMini = (props) => {
  const {
    onChange,
    routeKey,
    activeKeys,
    onSetActiveKey,
    direction,
    navigationTree,
    userAuthority,
    mode,
    selectedMenu,
    t,
    ...rest
  } = props;
  const { includedRouteTree } = useMenuActive(navigationTree, routeKey);
  const handleMenuItemSelect = ({
    key,
    title,
    menu,
    translateKey
  }) => {
    onChange({ title, menu, translateKey });
    onSetActiveKey([key]);
  };
  const handleLinkMenuItemSelect = ({ key }) => {
    onChange({});
    onSetActiveKey([key]);
  };
  useEffect(() => {
    if (includedRouteTree.type !== NAV_ITEM_TYPE_ITEM && !isEmpty(includedRouteTree)) {
      onChange({
        key: includedRouteTree.key,
        title: includedRouteTree.title,
        menu: includedRouteTree.subMenu,
        translateKey: includedRouteTree.translateKey
      });
    }
  }, [includedRouteTree.key]);
  const defaultActiveKeys = activeKeys && activeKeys.length > 0 ? activeKeys : isEmpty(selectedMenu) ? [] : [includedRouteTree.key];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ...rest, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: appConfig.entryPathHome,
        className: "stacked-mini-nav-header flex items-center justify-center",
        style: { height: HEADER_HEIGHT },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Logo,
          {
            imgClass: "max-h-10",
            mode,
            type: "streamline",
            className: SIDE_NAV_CONTENT_GUTTER
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollBar, { autoHide: true, direction, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Menu,
      {
        className: "px-4 pb-4",
        defaultActiveKeys,
        children: navigationTree.map((nav) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          AuthorityCheck,
          {
            authority: nav.authority,
            userAuthority,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { title: t(nav.translateKey, nav.title), children: nav.subMenu && nav.subMenu.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              Menu.MenuItem,
              {
                eventKey: nav.key,
                className: "mb-2",
                onSelect: () => handleMenuItemSelect({
                  key: nav.key,
                  title: nav.title,
                  menu: nav.subMenu,
                  translateKey: nav.translateKey
                }),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl", children: navigationIcon[nav.icon] })
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: nav.path,
                className: "flex items-center h-full w-full",
                onClick: () => handleLinkMenuItemSelect({
                  key: nav.key
                }),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Menu.MenuItem,
                  {
                    eventKey: nav.key,
                    className: "mb-2",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl", children: navigationIcon[nav.icon] })
                  }
                )
              }
            ) })
          },
          nav.key
        ))
      }
    ) })
  ] });
};

const StackedSideNavSecondary = (props) => {
  const {
    className,
    title,
    menu,
    routeKey,
    onCollapse,
    direction,
    translationSetup,
    userAuthority,
    ...rest
  } = props;
  const handleCollpase = () => {
    onCollapse();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: classNames("h-full", className), ...rest, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `flex items-center justify-between gap-4 pl-6 pr-4`,
        style: { height: HEADER_HEIGHT },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h5", { className: "font-bold", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "close-button",
              onClick: handleCollpase,
              children: [
                direction === DIR_LTR && /* @__PURE__ */ jsxRuntimeExports.jsx(HiOutlineArrowSmLeft, {}),
                direction === DIR_RTL && /* @__PURE__ */ jsxRuntimeExports.jsx(HiOutlineArrowSmRight, {})
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollBar, { autoHide: true, direction, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      VerticalMenuContent,
      {
        routeKey,
        navigationTree: menu,
        translationSetup,
        userAuthority
      }
    ) })
  ] });
};

const {useState} = await importShared('react');
const stackedSideNavDefaultStyle = {
  width: SPLITTED_SIDE_NAV_MINI_WIDTH
};
const StackedSideNav = ({
  translationSetup = appConfig.activeNavTranslation
}) => {
  const { t } = useTranslation(!translationSetup);
  const [selectedMenu, setSelectedMenu] = useState({});
  const [activeKeys, setActiveKeys] = useState([]);
  const mode = useThemeStore((state) => state.mode);
  const direction = useThemeStore((state) => state.direction);
  const currentRouteKey = useRouteKeyStore((state) => state.currentRouteKey);
  const userAuthority = useSessionUser((state) => state.user.authority);
  const { larger } = useResponsive();
  const navColor = (navType, mode2) => {
    return `${navType}-${mode2}`;
  };
  const handleChange = (selected) => {
    setSelectedMenu(selected);
  };
  const handleCollpase = () => {
    setSelectedMenu({});
    setActiveKeys([]);
  };
  const handleSetActiveKey = (key) => {
    setActiveKeys(key);
  };
  const stackedSideNavSecondaryDirStyle = () => {
    let style = {};
    const marginValue = `${ -270}px`;
    if (direction === DIR_LTR) {
      style = { marginLeft: marginValue };
    }
    if (direction === DIR_RTL) {
      style = { marginRight: marginValue };
    }
    return style;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: larger.md && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `stacked-side-nav`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      StackedSideNavMini,
      {
        className: `stacked-side-nav-mini ${navColor(
          "stacked-side-nav-mini",
          mode
        )}`,
        style: stackedSideNavDefaultStyle,
        routeKey: currentRouteKey,
        activeKeys,
        mode,
        direction,
        navigationTree: navigationConfig,
        userAuthority: userAuthority || [],
        selectedMenu,
        t,
        onChange: handleChange,
        onSetActiveKey: handleSetActiveKey
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `stacked-side-nav-secondary ${navColor(
          "stacked-side-nav-secondary",
          mode
        )}`,
        style: {
          width: STACKED_SIDE_NAV_SECONDARY_WIDTH,
          ...isEmpty(selectedMenu) ? stackedSideNavSecondaryDirStyle() : {}
        },
        children: !isEmpty(selectedMenu) && /* @__PURE__ */ jsxRuntimeExports.jsx(
          StackedSideNavSecondary,
          {
            title: t(
              selectedMenu.translateKey,
              selectedMenu.title
            ),
            menu: selectedMenu.menu,
            routeKey: currentRouteKey,
            direction,
            translationSetup,
            userAuthority: userAuthority || [],
            onCollapse: handleCollpase
          }
        )
      }
    )
  ] }) });
};

const StackedSide = ({ children }) => {
  const { larger, smaller } = useResponsive();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    LayoutBase,
    {
      type: LAYOUT_STACKED_SIDE,
      className: "app-layout-stacked-side flex flex-auto flex-col",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-auto min-w-0", children: [
        larger.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(StackedSideNav, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-auto min-h-screen min-w-0 relative w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Header,
            {
              className: "shadow-sm dark:shadow-2xl",
              headerStart: /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: smaller.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(MobileNav, {}) }),
              headerEnd: /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserDropdown, { hoverable: false }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full flex flex-auto flex-col", children })
        ] })
      ] })
    }
  );
};

export { StackedSide as default };
