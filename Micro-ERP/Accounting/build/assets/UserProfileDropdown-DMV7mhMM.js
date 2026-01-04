import { x as getI18n, y as getDefaults, z as useAuthority, j as jsxRuntimeExports, B as require_baseGetTag, C as requireIsObjectLike, e as classNames, H as HEADER_HEIGHT, c as classNames$1, g as useThemeStore, h as useRouteKeyStore, k as useSessionUser, d as appConfig, f as DIR_RTL, _ as __vitePreload, E as useAuth, b as Link } from './App-ru0hQtRT.js';
import { P as PiBagSimpleDuotone, z as PiBookBookmarkDuotone, B as PiBookOpenUserDuotone, C as PiArrowsInDuotone, E as PiAcornDuotone, G as PiHouseLineDuotone, H as require_getPrototype, I as Drawer, D as Dropdown, A as Avatar, J as PiSignOutDuotone, K as PiUserDuotone } from './index-COJ0Yonj.js';
import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { g as getDefaultExportFromCjs } from './_commonjsHelpers-D5KtpA0t.js';
import { c as HiOutlineMenu, d as HiOutlineMenuAlt2 } from './CloseButton-BAuB563Q.js';

const warn = (...args) => {
  if (console?.warn) {
    if (isString(args[0])) args[0] = `react-i18next:: ${args[0]}`;
    console.warn(...args);
  }
};
const alreadyWarned = {};
const warnOnce = (...args) => {
  if (isString(args[0]) && alreadyWarned[args[0]]) return;
  if (isString(args[0])) alreadyWarned[args[0]] = new Date();
  warn(...args);
};
const loadedClb = (i18n, cb) => () => {
  if (i18n.isInitialized) {
    cb();
  } else {
    const initialized = () => {
      setTimeout(() => {
        i18n.off('initialized', initialized);
      }, 0);
      cb();
    };
    i18n.on('initialized', initialized);
  }
};
const loadNamespaces = (i18n, ns, cb) => {
  i18n.loadNamespaces(ns, loadedClb(i18n, cb));
};
const loadLanguages = (i18n, lng, ns, cb) => {
  if (isString(ns)) ns = [ns];
  ns.forEach(n => {
    if (i18n.options.ns.indexOf(n) < 0) i18n.options.ns.push(n);
  });
  i18n.loadLanguages(lng, loadedClb(i18n, cb));
};
const hasLoadedNamespace = (ns, i18n, options = {}) => {
  if (!i18n.languages || !i18n.languages.length) {
    warnOnce('i18n.languages were undefined or empty', i18n.languages);
    return true;
  }
  return i18n.hasLoadedNamespace(ns, {
    lng: options.lng,
    precheck: (i18nInstance, loadNotPending) => {
      if (options.bindI18n?.indexOf('languageChanging') > -1 && i18nInstance.services.backendConnector.backend && i18nInstance.isLanguageChangingTo && !loadNotPending(i18nInstance.isLanguageChangingTo, ns)) return false;
    }
  });
};
const isString = obj => typeof obj === 'string';
const isObject = obj => typeof obj === 'object' && obj !== null;

const {createContext} = await importShared('react');
const I18nContext = createContext();
class ReportNamespaces {
  constructor() {
    this.usedNamespaces = {};
  }
  addUsedNamespaces(namespaces) {
    namespaces.forEach(ns => {
      this.usedNamespaces[ns] ??= true;
    });
  }
  getUsedNamespaces() {
    return Object.keys(this.usedNamespaces);
  }
}

const {useState: useState$2,useEffect: useEffect$1,useContext,useRef,useCallback} = await importShared('react');
const usePrevious = (value, ignore) => {
  const ref = useRef();
  useEffect$1(() => {
    ref.current = value;
  }, [value, ignore]);
  return ref.current;
};
const alwaysNewT = (i18n, language, namespace, keyPrefix) => i18n.getFixedT(language, namespace, keyPrefix);
const useMemoizedT = (i18n, language, namespace, keyPrefix) => useCallback(alwaysNewT(i18n, language, namespace, keyPrefix), [i18n, language, namespace, keyPrefix]);
const useTranslation$1 = (ns, props = {}) => {
  const {
    i18n: i18nFromProps
  } = props;
  const {
    i18n: i18nFromContext,
    defaultNS: defaultNSFromContext
  } = useContext(I18nContext) || {};
  const i18n = i18nFromProps || i18nFromContext || getI18n();
  if (i18n && !i18n.reportNamespaces) i18n.reportNamespaces = new ReportNamespaces();
  if (!i18n) {
    warnOnce('You will need to pass in an i18next instance by using initReactI18next');
    const notReadyT = (k, optsOrDefaultValue) => {
      if (isString(optsOrDefaultValue)) return optsOrDefaultValue;
      if (isObject(optsOrDefaultValue) && isString(optsOrDefaultValue.defaultValue)) return optsOrDefaultValue.defaultValue;
      return Array.isArray(k) ? k[k.length - 1] : k;
    };
    const retNotReady = [notReadyT, {}, false];
    retNotReady.t = notReadyT;
    retNotReady.i18n = {};
    retNotReady.ready = false;
    return retNotReady;
  }
  if (i18n.options.react?.wait) warnOnce('It seems you are still using the old wait option, you may migrate to the new useSuspense behaviour.');
  const i18nOptions = {
    ...getDefaults(),
    ...i18n.options.react,
    ...props
  };
  const {
    useSuspense,
    keyPrefix
  } = i18nOptions;
  let namespaces = defaultNSFromContext || i18n.options?.defaultNS;
  namespaces = isString(namespaces) ? [namespaces] : namespaces || ['translation'];
  i18n.reportNamespaces.addUsedNamespaces?.(namespaces);
  const ready = (i18n.isInitialized || i18n.initializedStoreOnce) && namespaces.every(n => hasLoadedNamespace(n, i18n, i18nOptions));
  const memoGetT = useMemoizedT(i18n, props.lng || null, i18nOptions.nsMode === 'fallback' ? namespaces : namespaces[0], keyPrefix);
  const getT = () => memoGetT;
  const getNewT = () => alwaysNewT(i18n, props.lng || null, i18nOptions.nsMode === 'fallback' ? namespaces : namespaces[0], keyPrefix);
  const [t, setT] = useState$2(getT);
  let joinedNS = namespaces.join();
  if (props.lng) joinedNS = `${props.lng}${joinedNS}`;
  const previousJoinedNS = usePrevious(joinedNS);
  const isMounted = useRef(true);
  useEffect$1(() => {
    const {
      bindI18n,
      bindI18nStore
    } = i18nOptions;
    isMounted.current = true;
    if (!ready && !useSuspense) {
      if (props.lng) {
        loadLanguages(i18n, props.lng, namespaces, () => {
          if (isMounted.current) setT(getNewT);
        });
      } else {
        loadNamespaces(i18n, namespaces, () => {
          if (isMounted.current) setT(getNewT);
        });
      }
    }
    if (ready && previousJoinedNS && previousJoinedNS !== joinedNS && isMounted.current) {
      setT(getNewT);
    }
    const boundReset = () => {
      if (isMounted.current) setT(getNewT);
    };
    if (bindI18n) i18n?.on(bindI18n, boundReset);
    if (bindI18nStore) i18n?.store.on(bindI18nStore, boundReset);
    return () => {
      isMounted.current = false;
      if (i18n) bindI18n?.split(' ').forEach(e => i18n.off(e, boundReset));
      if (bindI18nStore && i18n) bindI18nStore.split(' ').forEach(e => i18n.store.off(e, boundReset));
    };
  }, [i18n, joinedNS]);
  useEffect$1(() => {
    if (isMounted.current && ready) {
      setT(getT);
    }
  }, [i18n, keyPrefix, ready]);
  const ret = [t, i18n, ready];
  ret.t = t;
  ret.i18n = i18n;
  ret.ready = ready;
  if (ready) return ret;
  if (!ready && !useSuspense) return ret;
  throw new Promise(resolve => {
    if (props.lng) {
      loadLanguages(i18n, props.lng, namespaces, () => resolve());
    } else {
      loadNamespaces(i18n, namespaces, () => resolve());
    }
  });
};

const AuthorityCheck = (props) => {
  const { userAuthority = [], authority = [], children } = props;
  const roleMatched = useAuthority(userAuthority, authority);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: roleMatched ? children : null });
};

const navigationIcon = {
  home: /* @__PURE__ */ jsxRuntimeExports.jsx(PiHouseLineDuotone, {}),
  singleMenu: /* @__PURE__ */ jsxRuntimeExports.jsx(PiAcornDuotone, {}),
  collapseMenu: /* @__PURE__ */ jsxRuntimeExports.jsx(PiArrowsInDuotone, {}),
  groupSingleMenu: /* @__PURE__ */ jsxRuntimeExports.jsx(PiBookOpenUserDuotone, {}),
  groupCollapseMenu: /* @__PURE__ */ jsxRuntimeExports.jsx(PiBookBookmarkDuotone, {}),
  groupMenu: /* @__PURE__ */ jsxRuntimeExports.jsx(PiBagSimpleDuotone, {})
};

const NAV_ITEM_TYPE_TITLE = "title";
const NAV_ITEM_TYPE_COLLAPSE = "collapse";
const NAV_ITEM_TYPE_ITEM = "item";

var isPlainObject_1;
var hasRequiredIsPlainObject;

function requireIsPlainObject () {
	if (hasRequiredIsPlainObject) return isPlainObject_1;
	hasRequiredIsPlainObject = 1;
	var baseGetTag = require_baseGetTag(),
	    getPrototype = require_getPrototype(),
	    isObjectLike = requireIsObjectLike();

	/** `Object#toString` result references. */
	var objectTag = '[object Object]';

	/** Used for built-in method references. */
	var funcProto = Function.prototype,
	    objectProto = Object.prototype;

	/** Used to resolve the decompiled source of functions. */
	var funcToString = funcProto.toString;

	/** Used to check objects for own properties. */
	var hasOwnProperty = objectProto.hasOwnProperty;

	/** Used to infer the `Object` constructor. */
	var objectCtorString = funcToString.call(Object);

	/**
	 * Checks if `value` is a plain object, that is, an object created by the
	 * `Object` constructor or one with a `[[Prototype]]` of `null`.
	 *
	 * @static
	 * @memberOf _
	 * @since 0.8.0
	 * @category Lang
	 * @param {*} value The value to check.
	 * @returns {boolean} Returns `true` if `value` is a plain object, else `false`.
	 * @example
	 *
	 * function Foo() {
	 *   this.a = 1;
	 * }
	 *
	 * _.isPlainObject(new Foo);
	 * // => false
	 *
	 * _.isPlainObject([1, 2, 3]);
	 * // => false
	 *
	 * _.isPlainObject({ 'x': 0, 'y': 0 });
	 * // => true
	 *
	 * _.isPlainObject(Object.create(null));
	 * // => true
	 */
	function isPlainObject(value) {
	  if (!isObjectLike(value) || baseGetTag(value) != objectTag) {
	    return false;
	  }
	  var proto = getPrototype(value);
	  if (proto === null) {
	    return true;
	  }
	  var Ctor = hasOwnProperty.call(proto, 'constructor') && proto.constructor;
	  return typeof Ctor == 'function' && Ctor instanceof Ctor &&
	    funcToString.call(Ctor) == objectCtorString;
	}

	isPlainObject_1 = isPlainObject;
	return isPlainObject_1;
}

var isPlainObjectExports = requireIsPlainObject();
const isPlainObject = /*@__PURE__*/getDefaultExportFromCjs(isPlainObjectExports);

const {useMemo} = await importShared('react');
const getRouteInfo = (navTree, key) => {
  if (!Array.isArray(navTree) && navTree.key === key) {
    return navTree;
  }
  let activedRoute;
  let isIncludeActivedRoute = false;
  for (const p in navTree) {
    if (p !== "icon" && // eslint-disable-next-line no-prototype-builtins
    navTree.hasOwnProperty(p) && typeof navTree[p] === "object") {
      if (isPlainObject(navTree[p]) && navTree[p].subMenu?.length > 0) {
        if (navTree[p].subMenu.some(
          (el) => el.key === key
        )) {
          isIncludeActivedRoute = true;
        }
      }
      activedRoute = getRouteInfo(navTree[p], key);
      if (activedRoute) {
        if (isIncludeActivedRoute) {
          activedRoute.parentKey = navTree[p].key;
        }
        return activedRoute;
      }
    }
  }
  return activedRoute;
};
const findNestedRoute = (navTree, key) => {
  const found = navTree.find((node) => {
    return node.key === key;
  });
  if (found) {
    return true;
  }
  return navTree.some((c) => findNestedRoute(c.subMenu, key));
};
const getTopRouteKey = (navTree, key) => {
  let foundNav = {};
  navTree.forEach((nav) => {
    if (findNestedRoute([nav], key)) {
      foundNav = nav;
    }
  });
  return foundNav;
};
function useMenuActive(navTree, key) {
  const activedRoute = useMemo(() => {
    const route = getRouteInfo(navTree, key);
    return route;
  }, [navTree, key]);
  const includedRouteTree = useMemo(() => {
    const included = getTopRouteKey(navTree, key);
    return included;
  }, [navTree, key]);
  return { activedRoute, includedRouteTree };
}

const useTranslation = (usePlaceholder) => {
  const translatePlaceholder = (_, fallback) => {
    if (typeof fallback === "string") {
      return fallback;
    }
    return "";
  };
  const placehoderResponse = () => ({
    t: translatePlaceholder,
    ready: true,
    i18n: ""
  });
  const i18NextTranslation = useTranslation$1();
  return usePlaceholder ? placehoderResponse() : i18NextTranslation;
};

const navigationConfig = [
  {
    key: "home",
    path: "/home",
    title: "Home",
    translateKey: "nav.home",
    icon: "home",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [],
    subMenu: []
  },
  /** Example purpose only, please remove */
  {
    key: "singleMenuItem",
    path: "/single-menu-view",
    title: "Single menu item",
    translateKey: "nav.singleMenuItem",
    icon: "singleMenu",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [],
    subMenu: []
  },
  {
    key: "collapseMenu",
    path: "",
    title: "Collapse Menu",
    translateKey: "nav.collapseMenu.collapseMenu",
    icon: "collapseMenu",
    type: NAV_ITEM_TYPE_COLLAPSE,
    authority: [],
    subMenu: [
      {
        key: "collapseMenu.item1",
        path: "/collapse-menu-item-view-1",
        title: "Collapse menu item 1",
        translateKey: "nav.collapseMenu.item1",
        icon: "",
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
      },
      {
        key: "collapseMenu.item2",
        path: "/collapse-menu-item-view-2",
        title: "Collapse menu item 2",
        translateKey: "nav.collapseMenu.item2",
        icon: "",
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
      }
    ]
  },
  {
    key: "groupMenu",
    path: "",
    title: "Group Menu",
    translateKey: "nav.groupMenu.groupMenu",
    icon: "groupMenu",
    type: NAV_ITEM_TYPE_TITLE,
    authority: [],
    subMenu: [
      {
        key: "groupMenu.single",
        path: "/group-single-menu-item-view",
        title: "Group single menu item",
        translateKey: "nav.groupMenu.single",
        icon: "groupSingleMenu",
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
      },
      {
        key: "groupMenu.collapse",
        path: "",
        title: "Group collapse menu",
        translateKey: "nav.groupMenu.collapse.collapse",
        icon: "groupCollapseMenu",
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
          {
            key: "groupMenu.collapse.item1",
            path: "/group-collapse-menu-item-view-1",
            title: "Menu item 1",
            translateKey: "nav.groupMenu.collapse.item1",
            icon: "",
            type: NAV_ITEM_TYPE_ITEM,
            authority: [],
            subMenu: []
          },
          {
            key: "groupMenu.collapse.item2",
            path: "/group-collapse-menu-item-view-2",
            title: "Menu item 2",
            translateKey: "nav.groupMenu.collapse.item2",
            icon: "",
            type: NAV_ITEM_TYPE_ITEM,
            authority: [],
            subMenu: []
          }
        ]
      }
    ]
  }
];

const Header = (props) => {
  const {
    headerStart,
    headerEnd,
    headerMiddle,
    className,
    container,
    wrapperClass
  } = props;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: classNames("header", className), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: classNames(
        "header-wrapper",
        container && "container mx-auto",
        wrapperClass
      ),
      style: { height: HEADER_HEIGHT },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "header-action header-action-start", children: headerStart }),
        headerMiddle && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "header-action header-action-middle", children: headerMiddle }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "header-action header-action-end", children: headerEnd })
      ]
    }
  ) });
};

const withHeaderItem = (Component) => {
  const WithHeaderItem = (props) => {
    const { className, hoverable = true } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Component,
      {
        ...props,
        className: classNames$1(
          "header-action-item",
          hoverable && "header-action-item-hoverable",
          className
        )
      }
    );
  };
  WithHeaderItem.displayName = `withHeaderItem(${Component.displayName || Component.name || "Component"})`;
  return WithHeaderItem;
};

const {useEffect,useState: useState$1} = await importShared('react');

const twBreakpoint = {
  "2xl": "1536",
  xl: "1280",
  lg: "1024",
  md: "768",
  sm: "640",
  xs: "576"
};
const breakpointInt = (str = "") => {
  return parseInt(str.replace("px", ""));
};
const breakpoint = {
  "2xl": breakpointInt(twBreakpoint["2xl"]),
  // 1536
  xl: breakpointInt(twBreakpoint.xl),
  // 1280
  lg: breakpointInt(twBreakpoint.lg),
  // 1024
  md: breakpointInt(twBreakpoint.md),
  // 768
  sm: breakpointInt(twBreakpoint.sm),
  // 640
  xs: breakpointInt(twBreakpoint.xs)
  // 576
};
const useResponsive = () => {
  const getAllSizes = (comparator = "smaller") => {
    const currentWindowWidth = window.innerWidth;
    return Object.fromEntries(
      Object.entries(breakpoint).map(([key, value]) => [
        key,
        comparator === "larger" ? currentWindowWidth > value : currentWindowWidth < value
      ])
    );
  };
  const getResponsiveState = () => {
    const currentWindowWidth = window.innerWidth;
    return {
      windowWidth: currentWindowWidth,
      larger: getAllSizes("larger"),
      smaller: getAllSizes("smaller")
    };
  };
  const [responsive, setResponsive] = useState$1(getResponsiveState());
  const resizeHandler = () => {
    const responsiveState = getResponsiveState();
    setResponsive(responsiveState);
  };
  useEffect(() => {
    window.addEventListener("resize", resizeHandler);
    return () => window.removeEventListener("resize", resizeHandler);
  }, [responsive.windowWidth]);
  return responsive;
};

const NavToggle = ({ toggled, className }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, children: toggled ? /* @__PURE__ */ jsxRuntimeExports.jsx(HiOutlineMenu, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(HiOutlineMenuAlt2, {}) });
};

const {useState,Suspense,lazy} = await importShared('react');
const VerticalMenuContent = lazy(
  () => __vitePreload(() => import('./index-au3iD9aM.js'),true              ?[]:void 0)
);
const MobileNavToggle = withHeaderItem(NavToggle);
const MobileNav = ({
  translationSetup = appConfig.activeNavTranslation
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleOpenDrawer = () => {
    setIsOpen(true);
  };
  const handleDrawerClose = () => {
    setIsOpen(false);
  };
  const direction = useThemeStore((state) => state.direction);
  const currentRouteKey = useRouteKeyStore((state) => state.currentRouteKey);
  const userAuthority = useSessionUser((state) => state.user.authority);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl", onClick: handleOpenDrawer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MobileNavToggle, { toggled: isOpen }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Drawer,
      {
        title: "Navigation",
        isOpen,
        bodyClass: classNames$1("p-0"),
        width: 330,
        placement: direction === DIR_RTL ? "right" : "left",
        onClose: handleDrawerClose,
        onRequestClose: handleDrawerClose,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {}), children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          VerticalMenuContent,
          {
            collapsed: false,
            navigationTree: navigationConfig,
            routeKey: currentRouteKey,
            userAuthority,
            direction,
            translationSetup,
            onMenuItemClick: handleDrawerClose
          }
        ) })
      }
    )
  ] });
};

const dropdownItemList = [];
const _UserDropdown = () => {
  const { avatar, userName, email } = useSessionUser((state) => state.user);
  const { signOut } = useAuth();
  const handleSignOut = () => {
    signOut();
  };
  const avatarProps = {
    ...avatar ? { src: avatar } : { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PiUserDuotone, {}) }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Dropdown,
    {
      className: "flex",
      toggleClassName: "flex items-center",
      renderTitle: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cursor-pointer flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { size: 32, ...avatarProps }) }),
      placement: "bottom-end",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown.Item, { variant: "header", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-2 px-3 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { ...avatarProps }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-gray-900 dark:text-gray-100", children: userName || "Anonymous" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs", children: email || "No email available" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown.Item, { variant: "divider" }),
        dropdownItemList.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Dropdown.Item,
          {
            eventKey: item.label,
            className: "px-0",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "flex h-full w-full px-2", to: item.path, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex gap-2 items-center w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: item.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.label })
            ] }) })
          },
          item.label
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Dropdown.Item,
          {
            eventKey: "Sign Out",
            className: "gap-2",
            onClick: handleSignOut,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PiSignOutDuotone, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sign Out" })
            ]
          }
        )
      ]
    }
  );
};
const UserDropdown = withHeaderItem(_UserDropdown);

export { AuthorityCheck as A, Header as H, MobileNav as M, NAV_ITEM_TYPE_ITEM as N, UserDropdown as U, useMenuActive as a, useTranslation as b, navigationConfig as c, NavToggle as d, NAV_ITEM_TYPE_COLLAPSE as e, NAV_ITEM_TYPE_TITLE as f, navigationIcon as n, useResponsive as u, withHeaderItem as w };
