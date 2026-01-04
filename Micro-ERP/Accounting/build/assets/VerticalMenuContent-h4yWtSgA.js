import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { j as jsxRuntimeExports, b as Link, ae as themeConfig } from './App-ru0hQtRT.js';
import { M as Menu } from './index-D6OYBvt-.js';
import { U as Tooltip, D as Dropdown } from './index-COJ0Yonj.js';
import { n as navigationIcon, A as AuthorityCheck, b as useTranslation, a as useMenuActive, N as NAV_ITEM_TYPE_ITEM, e as NAV_ITEM_TYPE_COLLAPSE, f as NAV_ITEM_TYPE_TITLE } from './UserProfileDropdown-DMV7mhMM.js';

const VerticalMenuIcon = ({ icon }) => {
  if (typeof icon !== "string" && !icon) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: navigationIcon[icon] && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-2xl`, children: navigationIcon[icon] }) });
};

const { MenuItem: MenuItem$1 } = Menu;
const CollapsedItem$1 = ({
  nav,
  children,
  direction,
  renderAsIcon,
  onLinkClick,
  userAuthority,
  t,
  currentKey
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthorityCheck, { userAuthority, authority: nav.authority, children: renderAsIcon ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    Tooltip,
    {
      title: t(nav.translateKey, nav.title),
      placement: direction === "rtl" ? "left" : "right",
      children
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown.Item, { active: currentKey === nav.key, children: nav.path ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      className: "h-full w-full flex items-center outline-hidden",
      to: nav.path,
      target: nav.isExternalLink ? "_blank" : "",
      onClick: () => onLinkClick?.({
        key: nav.key,
        title: nav.title,
        path: nav.path
      }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(nav.translateKey, nav.title) })
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(nav.translateKey, nav.title) }) }) });
};
const DefaultItem$1 = (props) => {
  const {
    nav,
    onLinkClick,
    showTitle,
    indent,
    showIcon = true,
    userAuthority,
    t
  } = props;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthorityCheck, { userAuthority, authority: nav.authority, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem$1, { eventKey: nav.key, dotIndent: indent, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: nav.path,
      className: "flex items-center gap-2 h-full w-full",
      target: nav.isExternalLink ? "_blank" : "",
      onClick: () => onLinkClick?.({
        key: nav.key,
        title: nav.title,
        path: nav.path
      }),
      children: [
        showIcon && /* @__PURE__ */ jsxRuntimeExports.jsx(VerticalMenuIcon, { icon: nav.icon }),
        showTitle && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(nav.translateKey, nav.title) })
      ]
    }
  ) }, nav.key) });
};
const VerticalSingleMenuItem = ({
  nav,
  onLinkClick,
  sideCollapsed,
  direction,
  indent,
  renderAsIcon,
  userAuthority,
  showIcon,
  showTitle,
  t,
  currentKey,
  parentKeys
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: sideCollapsed ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    CollapsedItem$1,
    {
      currentKey,
      parentKeys,
      nav,
      direction,
      renderAsIcon,
      userAuthority,
      t,
      onLinkClick,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        DefaultItem$1,
        {
          nav,
          sideCollapsed,
          userAuthority,
          showIcon,
          showTitle,
          t,
          onLinkClick
        }
      )
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
    DefaultItem$1,
    {
      nav,
      sideCollapsed,
      userAuthority,
      showIcon,
      showTitle,
      indent,
      t,
      onLinkClick
    }
  ) });
};

const { MenuItem, MenuCollapse } = Menu;
const DefaultItem = ({
  nav,
  indent,
  dotIndent,
  children,
  userAuthority,
  t
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthorityCheck, { userAuthority, authority: nav.authority, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    MenuCollapse,
    {
      label: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(VerticalMenuIcon, { icon: nav.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(nav.translateKey, nav.title) })
      ] }),
      eventKey: nav.key,
      expanded: false,
      dotIndent,
      indent,
      children
    },
    nav.key
  ) });
};
const CollapsedItem = ({
  nav,
  direction,
  children,
  t,
  renderAsIcon,
  userAuthority,
  parentKeys
}) => {
  const menuItem = /* @__PURE__ */ jsxRuntimeExports.jsx(
    MenuItem,
    {
      isActive: parentKeys?.includes(nav.key),
      eventKey: nav.key,
      className: "mb-2",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(VerticalMenuIcon, { icon: nav.icon })
    },
    nav.key
  );
  const dropdownItem = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t(nav.translateKey, nav.title) }, nav.key);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthorityCheck, { userAuthority, authority: nav.authority, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dropdown,
    {
      trigger: "hover",
      renderTitle: renderAsIcon ? menuItem : dropdownItem,
      placement: direction === "rtl" ? "left-start" : "right-start",
      children
    }
  ) });
};
const VerticalCollapsedMenuItem = ({
  sideCollapsed,
  ...rest
}) => {
  return sideCollapsed ? /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsedItem, { ...rest }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DefaultItem, { ...rest });
};

const {useState,useEffect,Fragment:Fragment2} = await importShared('react');
const { MenuGroup } = Menu;
const MAX_CASCADE_LEVEL = 2;
const VerticalMenuContent = (props) => {
  const {
    collapsed,
    routeKey,
    navigationTree = [],
    onMenuItemClick,
    direction = themeConfig.direction,
    translationSetup,
    userAuthority
  } = props;
  const { t } = useTranslation(!translationSetup);
  const [defaulExpandKey, setDefaulExpandKey] = useState([]);
  const { activedRoute } = useMenuActive(navigationTree, routeKey);
  useEffect(() => {
    if (activedRoute?.parentKey) {
      setDefaulExpandKey([activedRoute?.parentKey]);
    }
  }, [activedRoute?.parentKey]);
  const handleLinkClick = () => {
    onMenuItemClick?.();
  };
  const renderNavigation = (navTree, cascade = 0, indent) => {
    const nextCascade = cascade + 1;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: navTree.map((nav) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Fragment2, { children: [
      nav.type === NAV_ITEM_TYPE_ITEM && /* @__PURE__ */ jsxRuntimeExports.jsx(
        VerticalSingleMenuItem,
        {
          currentKey: activedRoute?.key,
          parentKeys: defaulExpandKey,
          nav,
          sideCollapsed: collapsed,
          direction,
          indent,
          renderAsIcon: cascade <= 0,
          showIcon: cascade <= 0,
          userAuthority,
          showTitle: collapsed ? cascade >= 1 : cascade <= MAX_CASCADE_LEVEL,
          t,
          onLinkClick: handleLinkClick
        },
        nav.key
      ),
      nav.type === NAV_ITEM_TYPE_COLLAPSE && /* @__PURE__ */ jsxRuntimeExports.jsx(
        VerticalCollapsedMenuItem,
        {
          currentKey: activedRoute?.key,
          parentKeys: defaulExpandKey,
          nav,
          sideCollapsed: collapsed,
          direction,
          indent: nextCascade >= MAX_CASCADE_LEVEL,
          dotIndent: nextCascade >= MAX_CASCADE_LEVEL,
          renderAsIcon: nextCascade <= 1,
          userAuthority,
          t,
          onLinkClick: onMenuItemClick,
          children: nav.subMenu && nav.subMenu.length > 0 && renderNavigation(
            nav.subMenu,
            nextCascade,
            true
          )
        },
        nav.key
      ),
      nav.type === NAV_ITEM_TYPE_TITLE && /* @__PURE__ */ jsxRuntimeExports.jsx(
        AuthorityCheck,
        {
          userAuthority,
          authority: nav.authority,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            MenuGroup,
            {
              label: t(nav.translateKey) || nav.title,
              children: nav.subMenu && nav.subMenu.length > 0 && renderNavigation(
                nav.subMenu,
                cascade,
                false
              )
            },
            nav.key
          )
        }
      )
    ] }, nav.key)) });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Menu,
    {
      className: "px-4 pb-4",
      sideCollapsed: collapsed,
      defaultActiveKeys: activedRoute?.key ? [activedRoute.key] : [],
      defaultExpandedKeys: defaulExpandKey,
      defaultCollapseActiveKeys: activedRoute?.parentKey ? [activedRoute.parentKey] : [],
      children: renderNavigation(navigationTree, 0)
    }
  );
};

export { VerticalMenuContent as V };
