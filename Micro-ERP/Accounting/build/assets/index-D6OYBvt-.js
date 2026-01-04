import { c as classNames, j as jsxRuntimeExports, O as useConfig } from './App-ru0hQtRT.js';
import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { V as MenuItem$1, W as PiDotOutlineFill, y as TbChevronDown } from './index-COJ0Yonj.js';
import { m as motion } from './CloseButton-BAuB563Q.js';

const {createContext: createContext$2} = await importShared('react');

const MenuContext = createContext$2({});
const MenuContextProvider = MenuContext.Provider;
const MenuContextConsumer = MenuContext.Consumer;

const Menu$1 = (props) => {
  const {
    children,
    className,
    defaultActiveKeys = [],
    defaultExpandedKeys = [],
    defaultCollapseActiveKeys = [],
    menuItemHeight = 48,
    onSelect,
    ref,
    sideCollapsed = false,
    ...rest
  } = props;
  const menuDefaultClass = "menu";
  const menuClass = classNames(menuDefaultClass, className);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { ref, className: menuClass, ...rest, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    MenuContextProvider,
    {
      value: {
        onSelect,
        menuItemHeight,
        sideCollapsed,
        defaultExpandedKeys,
        defaultActiveKeys,
        defaultCollapseActiveKeys
      },
      children
    }
  ) });
};

const {createContext: createContext$1} = await importShared('react');

const GroupContext = createContext$1(null);
const GroupContextProvider = GroupContext.Provider;
const GroupContextConsumer = GroupContext.Consumer;

const {createContext} = await importShared('react');

const CollapseContext = createContext(false);
const CollapseContextProvider = CollapseContext.Provider;
const CollapseContextConsumer = CollapseContext.Consumer;

const MenuItem = (props) => {
  const { eventKey, ...rest } = props;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(MenuContextConsumer, { children: (context) => /* @__PURE__ */ jsxRuntimeExports.jsx(GroupContextConsumer, { children: () => /* @__PURE__ */ jsxRuntimeExports.jsx(CollapseContextConsumer, { children: () => /* @__PURE__ */ jsxRuntimeExports.jsx(
    MenuItem$1,
    {
      menuItemHeight: context.menuItemHeight,
      isActive: context.defaultActiveKeys.includes(eventKey),
      eventKey,
      onSelect: context.onSelect,
      ...rest
    }
  ) }) }) });
};
MenuItem.displayName = "MenuItem";

const {useState,useEffect,useContext: useContext$1} = await importShared('react');
const MenuCollapse = (props) => {
  const {
    active,
    children,
    className,
    eventKey,
    expanded = false,
    indent = true,
    label = null,
    dotIndent,
    onToggle
  } = props;
  const [isExpanded, setIsExpanded] = useState(expanded);
  const { sideCollapsed, defaultExpandedKeys, defaultCollapseActiveKeys } = useContext$1(MenuContext);
  const { direction } = useConfig();
  useEffect(() => {
    if (defaultExpandedKeys.includes(eventKey)) {
      setIsExpanded(true);
    }
    if (expanded !== isExpanded) {
      setIsExpanded(true);
    }
  }, [expanded, eventKey, defaultExpandedKeys]);
  const toggleCollapse = (e) => {
    if (typeof onToggle === "function") {
      onToggle(!isExpanded, e);
    }
    setIsExpanded(!isExpanded);
  };
  const menuCollapseItemClass = classNames(
    "menu-collapse-item",
    (defaultCollapseActiveKeys && defaultCollapseActiveKeys.includes(eventKey) || active) && "menu-collapse-item-active",
    className
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "menu-collapse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: menuCollapseItemClass,
        role: "presentation",
        onClick: toggleCollapse,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            dotIndent && /* @__PURE__ */ jsxRuntimeExports.jsx(
              PiDotOutlineFill,
              {
                className: classNames(
                  "text-3xl w-[24px]",
                  !active && "opacity-25"
                )
              }
            ),
            label
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.span,
            {
              className: "text-lg mt-1",
              initial: { transform: "rotate(0deg)" },
              animate: {
                transform: isExpanded ? "rotate(-180deg)" : "rotate(0deg)"
              },
              transition: { duration: 0.15 },
              children: sideCollapsed ? null : /* @__PURE__ */ jsxRuntimeExports.jsx(TbChevronDown, {})
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CollapseContextProvider, { value: isExpanded, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.ul,
      {
        className: indent ? direction === "rtl" ? "mr-8" : "ml-8" : "",
        initial: { opacity: 0, height: 0, overflow: "hidden" },
        animate: {
          opacity: isExpanded ? 1 : 0,
          height: isExpanded ? "auto" : 0
        },
        transition: { duration: 0.15 },
        children
      }
    ) })
  ] });
};
MenuCollapse.displayName = "MenuCollapse";

const {useContext} = await importShared('react');
const MenuGroup = (props) => {
  const { label, children, className } = props;
  const { sideCollapsed } = useContext(MenuContext);
  const menuGroupDefaultClass = "menu-group";
  const menuGroupClass = classNames(menuGroupDefaultClass, className);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: menuGroupClass, children: [
    label && !sideCollapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: classNames("menu-title"), children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(GroupContextProvider, { value: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children }) })
  ] });
};
MenuGroup.displayName = "MenuGroup";

const Menu = Menu$1;
Menu.MenuItem = MenuItem;
Menu.MenuCollapse = MenuCollapse;
Menu.MenuGroup = MenuGroup;

export { Menu as M };
