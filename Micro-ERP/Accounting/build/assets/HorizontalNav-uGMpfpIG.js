import { g as useThemeStore, j as jsxRuntimeExports, b as Link, d as appConfig, c as classNames, e as classNames$1, h as useRouteKeyStore, k as useSessionUser } from './App-ru0hQtRT.js';
import { L as Logo } from './Logo-BYMzsSpg.js';
import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { u as useFloatingTree, a as useFloatingNodeId, b as useFloatingParentNodeId, c as useListItem, d as useFloating, e as useTransitionStyles, f as useHover, s as safePolygon, g as useClick, h as useRole, i as useDismiss, j as useListNavigation, k as useTypeahead, l as useInteractions, m as useMergeRefs, F as FloatingTree, n as FloatingNode, o as FloatingList, p as FloatingPortal, q as FloatingFocusManager, t as autoUpdate, v as offset, w as flip, x as shift, T as TbCircle, A as Avatar, D as Dropdown, y as TbChevronDown } from './index-COJ0Yonj.js';
import { A as AuthorityCheck, n as navigationIcon, N as NAV_ITEM_TYPE_ITEM, e as NAV_ITEM_TYPE_COLLAPSE, b as useTranslation, a as useMenuActive, c as navigationConfig } from './UserProfileDropdown-DMV7mhMM.js';

const HeaderLogo = ({ mode }) => {
  const defaultMode = useThemeStore((state) => state.mode);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: appConfig.entryPathHome, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Logo,
    {
      imgClass: "max-h-10",
      mode: mode || defaultMode,
      className: "hidden lg:block"
    }
  ) });
};

const HorizontalMenuNavLink = ({
  path,
  children,
  isExternalLink,
  className,
  onClick
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      className: classNames(
        "w-full flex items-center outline-0",
        className
      ),
      to: path,
      target: isExternalLink ? "_blank" : "",
      onClick,
      children
    }
  );
};

const HorizontalMenuDropdownTrigger = (props) => {
  const { className, active, asElement = "button", ...rest } = props;
  const commonProps = {
    className: classNames$1(
      "font-semibold inline-flex h-9 w-max items-center justify-center rounded-lg bg-background px-4 py-2 dark:text-gray-300 dark:hover:text-gray-100 text-gray-900 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors",
      className,
      active && "bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/20"
    )
  };
  if (asElement === "a") {
    const { path, isExternalLink, ...anchorProps } = rest;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      HorizontalMenuNavLink,
      {
        path,
        isExternalLink,
        ...commonProps,
        ...anchorProps
      }
    );
  }
  if (asElement === "button") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        ref: rest.ref,
        ...commonProps,
        ...rest
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {});
};

const {useEffect,useState: useState$1,useRef,useContext,createContext} = await importShared('react');
const MenuContext = createContext({
  getItemProps: () => ({}),
  activeIndex: null,
  setActiveIndex: () => {
  },
  setHasFocusInside: () => {
  },
  isOpen: false
});
const HorizontalMenuDropdown = (props) => {
  const { menuContent, triggerContent, dropdownLean } = props;
  const [isOpen, setIsOpen] = useState$1(false);
  const [hasFocusInside, setHasFocusInside] = useState$1(false);
  const [activeIndex, setActiveIndex] = useState$1(null);
  const elementsRef = useRef([]);
  const labelsRef = useRef([]);
  const parent = useContext(MenuContext);
  const tree = useFloatingTree();
  const nodeId = useFloatingNodeId();
  const parentId = useFloatingParentNodeId();
  const item = useListItem();
  const isNested = parentId != null;
  const { floatingStyles, refs, context } = useFloating({
    nodeId,
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: isNested ? "right-start" : dropdownLean ? "bottom-start" : "bottom",
    middleware: [
      offset({
        mainAxis: isNested ? 0 : 4,
        alignmentAxis: isNested ? -4 : 0
      }),
      flip(),
      shift()
    ],
    whileElementsMounted: autoUpdate
  });
  const { isMounted, styles } = useTransitionStyles(context, {
    common: ({ side }) => ({
      transformOrigin: {
        top: "bottom",
        bottom: "top",
        left: "right",
        right: "left"
      }[side]
    }),
    initial: {
      transform: "translateY(-5%)",
      opacity: 0
    },
    duration: 200,
    open: {
      opacity: 1,
      transform: "translateY(0%)"
    },
    close: {
      opacity: 0,
      transform: "translateY(-5%)"
    }
  });
  const hover = useHover(context, {
    enabled: isNested,
    handleClose: safePolygon({ blockPointerEvents: true })
  });
  const click = useClick(context, {
    event: "mousedown",
    toggle: !isNested,
    ignoreMouse: isNested
  });
  const role = useRole(context, { role: "menu" });
  const dismiss = useDismiss(context, { bubbles: true });
  const listNavigation = useListNavigation(context, {
    listRef: elementsRef,
    activeIndex,
    nested: isNested,
    onNavigate: setActiveIndex
  });
  const typeahead = useTypeahead(context, {
    listRef: labelsRef,
    onMatch: isOpen ? setActiveIndex : void 0,
    activeIndex
  });
  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
    hover,
    click,
    role,
    dismiss,
    listNavigation,
    typeahead
  ]);
  const handleDropdownClose = () => {
    setIsOpen(false);
  };
  useEffect(() => {
    if (!tree) return;
    function handleTreeClick() {
      handleDropdownClose();
    }
    function onSubMenuOpen(event) {
      if (event.nodeId !== nodeId && event.parentId === parentId) {
        handleDropdownClose();
      }
    }
    tree.events.on("click", handleTreeClick);
    tree.events.on("menuopen", onSubMenuOpen);
    return () => {
      tree.events.off("click", handleTreeClick);
      tree.events.off("menuopen", onSubMenuOpen);
    };
  }, [tree, nodeId, parentId]);
  useEffect(() => {
    if (isOpen && tree) {
      tree.events.emit("menuopen", { parentId, nodeId });
    }
  }, [tree, isOpen, nodeId, parentId]);
  const dropdownRef = useMergeRefs([refs.setReference, item.ref]);
  const dropdownProps = {
    ...getReferenceProps(
      parent.getItemProps({
        ...props,
        onFocus() {
          setHasFocusInside(false);
          parent.setHasFocusInside(true);
        }
      })
    )
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingTree, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(FloatingNode, { id: nodeId, children: [
    triggerContent?.({
      ref: dropdownRef,
      props: dropdownProps,
      hasFocusInside,
      isOpen: isMounted
    }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      MenuContext.Provider,
      {
        value: {
          activeIndex,
          setActiveIndex,
          getItemProps,
          setHasFocusInside,
          isOpen
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          FloatingList,
          {
            elementsRef,
            labelsRef,
            children: isMounted && /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingPortal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              FloatingFocusManager,
              {
                context,
                modal: false,
                initialFocus: isNested ? -1 : 0,
                returnFocus: !isNested,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    ref: refs.setFloating,
                    style: floatingStyles,
                    className: "outline-hidden z-30",
                    ...getFloatingProps(),
                    children: menuContent?.({
                      styles,
                      handleDropdownClose
                    })
                  }
                )
              }
            ) })
          }
        )
      }
    )
  ] }) });
};

const {useState} = await importShared('react');
const gridClasses = {
  1: {
    grid: "grid-cols-1",
    width: "w-[150px]"
  },
  2: {
    grid: "grid-cols-2",
    width: "w-[350px]"
  },
  3: {
    grid: "grid-cols-3",
    width: "w-[750px]"
  },
  4: {
    grid: "grid-cols-4",
    width: "w-[950px]"
  },
  5: {
    grid: "grid-cols-5",
    width: "w-[1150px]"
  }
};
const MenuItem = ({
  children,
  className,
  active,
  ...rest
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: classNames$1(
        "cursor-pointer font-semibold px-3 rounded-lg flex items-center w-full whitespace-nowrap gap-x-2 transition-colors duration-150 hover:text-gray-900 hover:bg-gray-100 dark:hover:text-gray-100 dark:hover:bg-gray-800",
        active && "bg-gray-100 dark:bg-gray-800",
        className
      ),
      role: "menuitem",
      ...rest,
      children
    }
  );
};
const MenuIcon = ({ icon }) => {
  if (typeof icon !== "string" && !icon) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: navigationIcon[icon] && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xl`, children: navigationIcon[icon] || /* @__PURE__ */ jsxRuntimeExports.jsx(TbCircle, {}) }) });
};
const MenuLink = ({
  path,
  isExternalLink,
  onClick,
  icon,
  title,
  description,
  active
}) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  HorizontalMenuNavLink,
  {
    path,
    isExternalLink,
    className: "gap-2 block",
    onClick,
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(MenuItem, { className: "py-2 px-2 gap-3", active, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Avatar,
        {
          className: classNames$1(
            "bg-white dark:bg-transparent p-2 border-2 border-gray-200 dark:border-gray-600",
            active ? "text-primary" : "text-gray-900 dark:text-gray-100"
          ),
          size: 40,
          icon,
          shape: "round"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "heading-text font-bold", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs truncate", children: description })
      ] })
    ] })
  }
);
const ColumnsLayout = (props) => {
  const {
    navigationTree,
    t,
    onDropdownClose,
    columns = 1,
    showColumnTitle = true,
    routeKey,
    userAuthority
  } = props;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex max-w-[1400px] w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: classNames$1(
          "grid gap-y-6 gap-x-8 p-6 flex-1",
          gridClasses[columns]?.grid
        ),
        children: navigationTree.map((nav) => {
          if (nav.subMenu.length > 0) {
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              AuthorityCheck,
              {
                userAuthority,
                authority: nav.authority,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[250px]", children: [
                  showColumnTitle && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "heading-text font-bold mb-2", children: t(nav.translateKey, nav.title) }),
                  nav.subMenu.map((subNav) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AuthorityCheck,
                    {
                      userAuthority,
                      authority: subNav.authority,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        MenuLink,
                        {
                          path: subNav.path,
                          isExternalLink: subNav.isExternalLink,
                          icon: navigationIcon[subNav.icon] || /* @__PURE__ */ jsxRuntimeExports.jsx(TbCircle, {}),
                          title: t(
                            subNav.translateKey,
                            subNav.title
                          ),
                          description: t(
                            subNav.meta?.description?.translateKey || "",
                            subNav.meta?.description?.label || ""
                          ),
                          active: subNav.key === routeKey,
                          onClick: onDropdownClose
                        }
                      ) }, subNav.key)
                    },
                    subNav.key
                  ))
                ] })
              },
              nav.key
            );
          }
          return null;
        })
      }
    ),
    navigationTree.some((nav) => nav.type === NAV_ITEM_TYPE_ITEM) && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: classNames$1(
          "ltr:border-l rtl:border-r border-gray-200 dark:border-gray-800 min-w-[280px] p-4 flex flex-col"
        ),
        children: navigationTree.map((nav) => {
          if (nav.subMenu.length === 0 && nav.type === NAV_ITEM_TYPE_ITEM) {
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              AuthorityCheck,
              {
                userAuthority,
                authority: nav.authority,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MenuLink,
                  {
                    path: nav.path,
                    isExternalLink: nav.isExternalLink,
                    icon: navigationIcon[nav.icon] || /* @__PURE__ */ jsxRuntimeExports.jsx(TbCircle, {}),
                    title: t(nav.translateKey, nav.title),
                    description: t(
                      nav.meta?.description?.translateKey || "",
                      nav.meta?.description?.label || ""
                    ),
                    active: nav.key === routeKey,
                    onClick: onDropdownClose
                  },
                  nav.key
                )
              },
              nav.key
            );
          }
          return null;
        })
      }
    )
  ] });
};
const DefaultLayout = ({
  navigationTree,
  t,
  onDropdownClose,
  routeKey,
  userAuthority
}) => {
  const renderNavigation = (navTree, cascade) => {
    const nextCascade = cascade + 1;
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: classNames$1(cascade === 0 && "p-3"), children: navTree.map((nav) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      AuthorityCheck,
      {
        userAuthority,
        authority: nav.authority,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
          nav.type === NAV_ITEM_TYPE_ITEM && /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown.Item, { active: routeKey === nav.key, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            HorizontalMenuNavLink,
            {
              path: nav.path,
              isExternalLink: nav.isExternalLink,
              className: "gap-2 h-full",
              onClick: onDropdownClose,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MenuIcon, { icon: nav.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(nav.translateKey, nav.title) })
              ]
            }
          ) }),
          nav.type === NAV_ITEM_TYPE_COLLAPSE && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Dropdown,
            {
              renderTitle: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MenuIcon, { icon: nav.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(nav.translateKey, nav.title) })
              ] }),
              children: nav.subMenu && nav.subMenu.length > 0 && renderNavigation(
                nav.subMenu,
                nextCascade
              )
            }
          )
        ] })
      },
      nav.key
    )) });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderNavigation(navigationTree, 0) });
};
const TabLayout = ({
  navigationTree,
  t,
  onDropdownClose,
  columns,
  routeKey,
  userAuthority,
  routeParentKey
}) => {
  const [activeKey, setActiveKey] = useState(
    navigationTree.some((nav) => nav.key === routeParentKey) ? routeParentKey : navigationTree[0]?.key || ""
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: navigationTree.map((nav) => {
      if (nav.subMenu.length > 0) {
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          AuthorityCheck,
          {
            userAuthority,
            authority: nav.authority,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-[250px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              MenuItem,
              {
                className: "py-2 px-2 gap-3",
                active: nav.key === activeKey,
                onClick: () => setActiveKey(nav.key),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Avatar,
                    {
                      className: classNames$1(
                        "bg-white dark:bg-transparent p-2 border-2 border-gray-200 dark:border-gray-600",
                        nav.key === routeKey ? "text-primary" : "text-gray-900 dark:text-gray-100"
                      ),
                      size: 40,
                      icon: navigationIcon[nav.icon] || /* @__PURE__ */ jsxRuntimeExports.jsx(TbCircle, {}),
                      shape: "round"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "heading-text font-bold", children: t(
                      nav.translateKey,
                      nav.title
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs truncate", children: t(
                      nav.meta?.description?.translateKey || "",
                      nav.meta?.description?.label || ""
                    ) })
                  ] })
                ]
              }
            ) }, nav.key) })
          },
          nav.key
        );
      }
      return null;
    }) }),
    navigationTree.some(
      (nav) => nav.key === activeKey && nav.type === NAV_ITEM_TYPE_COLLAPSE
    ) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ltr:border-l rtl:border-r border-gray-200 dark:border-gray-800 p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: classNames$1(
          "grid gap-x-8 flex-1",
          gridClasses[columns]?.grid,
          gridClasses[columns]?.width
        ),
        children: navigationTree.find((nav) => nav.key === activeKey)?.subMenu.map((nav) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          AuthorityCheck,
          {
            userAuthority,
            authority: nav.authority,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              HorizontalMenuNavLink,
              {
                path: nav.path,
                isExternalLink: nav.isExternalLink,
                className: "gap-2 group",
                onClick: () => onDropdownClose(),
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: classNames$1(
                      "flex items-center gap-2 h-[42px] heading-text group-hover:text-primary",
                      routeKey === nav.key && "text-primary"
                    ),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: navigationIcon[nav.icon] || /* @__PURE__ */ jsxRuntimeExports.jsx(TbCircle, {}) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(nav.translateKey, nav.title) })
                    ]
                  }
                )
              }
            )
          },
          nav.key
        ))
      }
    ) })
  ] });
};
const HorizontalMenuDropdownContent = (props) => {
  const { style, navigationTree, layoutMeta, ...rest } = props;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl bg-white dark:bg-gray-900 ring-0 shadow-[0px_48px_64px_-16px_rgba(0,0,0,0.25)] border border-gray-100 dark:border-gray-800 focus:outline-hidden min-w-[180px]",
      style,
      children: [
        layoutMeta?.layout === "default" && /* @__PURE__ */ jsxRuntimeExports.jsx(DefaultLayout, { navigationTree, ...rest }),
        layoutMeta?.layout === "columns" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ColumnsLayout,
          {
            navigationTree,
            columns: layoutMeta.columns,
            showColumnTitle: layoutMeta.showColumnTitle,
            ...rest
          }
        ),
        layoutMeta?.layout === "tabs" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          TabLayout,
          {
            navigationTree,
            columns: layoutMeta.columns,
            ...rest
          }
        ),
        !layoutMeta && /* @__PURE__ */ jsxRuntimeExports.jsx(DefaultLayout, { navigationTree, ...rest })
      ]
    }
  );
};

const HorizontalMenuContent = (props) => {
  const {
    routeKey,
    navigationTree = [],
    translationSetup,
    userAuthority
  } = props;
  const { t } = useTranslation(!translationSetup);
  const { activedRoute } = useMenuActive(navigationTree, routeKey);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: navigationTree.map((nav) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    AuthorityCheck,
    {
      userAuthority,
      authority: nav.authority,
      children: nav.subMenu.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        HorizontalMenuDropdown,
        {
          dropdownLean: nav.meta?.horizontalMenu?.layout === "default",
          triggerContent: ({ ref, props: props2 }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            HorizontalMenuDropdownTrigger,
            {
              ref,
              ...props2,
              asElement: "button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(nav.translateKey, nav.title) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TbChevronDown, {})
              ] })
            }
          ),
          menuContent: ({ styles, handleDropdownClose }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            HorizontalMenuDropdownContent,
            {
              style: styles,
              navigationTree: nav.subMenu,
              t,
              layoutMeta: nav?.meta?.horizontalMenu,
              routeKey,
              routeParentKey: activedRoute?.parentKey,
              userAuthority,
              onDropdownClose: handleDropdownClose
            }
          )
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        HorizontalMenuDropdownTrigger,
        {
          ...props,
          path: nav.path,
          isExternalLink: nav.isExternalLink,
          active: activedRoute?.key === nav.key,
          asElement: "a",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(nav.translateKey, nav.title) }) })
        }
      )
    },
    nav.key
  )) });
};

const HorizontalNav = ({
  translationSetup = appConfig.activeNavTranslation
}) => {
  const currentRouteKey = useRouteKeyStore((state) => state.currentRouteKey);
  const userAuthority = useSessionUser((state) => state.user.authority);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    HorizontalMenuContent,
    {
      navigationTree: navigationConfig,
      routeKey: currentRouteKey,
      userAuthority: userAuthority || [],
      translationSetup
    }
  );
};

export { HorizontalNav as H, HeaderLogo as a };
