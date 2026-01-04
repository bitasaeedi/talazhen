import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { O as useConfig, c as classNames, j as jsxRuntimeExports, T as GenIcon, M as useNavigate } from './App-ru0hQtRT.js';
import { B as Button } from './FormContainer-DDB9qK5O.js';
import { L as TbMinus, M as TbPlus } from './index-COJ0Yonj.js';
import './Upload-D6DQbpvN.js';
import './index-D6OYBvt-.js';

const defaultHeaderConfig = {
  bordered: true
};
const defaultFooterConfig = {
  bordered: true
};
const Card = (props) => {
  const { ui } = useConfig();
  const {
    bodyClass,
    children,
    className,
    clickable = false,
    bordered = ui?.card?.cardBordered ?? true,
    header = {},
    footer = {},
    ref,
    onClick,
    ...rest
  } = props;
  const headerProps = {
    ...defaultHeaderConfig,
    ...header
  };
  const footerProps = {
    ...defaultFooterConfig,
    ...footer
  };
  const cardClass = classNames(
    "card",
    className,
    bordered ? `card-border` : `card-shadow`,
    clickable && "cursor-pointer user-select-none"
  );
  const cardBodyClasss = classNames("card-body", bodyClass);
  const cardHeaderClass = classNames(
    "card-header",
    headerProps.bordered ? "card-header-border" : null,
    headerProps.extra ? "card-header-extra" : null,
    headerProps.className
  );
  const cardFooterClass = classNames(
    "card-footer",
    footerProps.bordered && `card-footer-border`,
    footerProps.className
  );
  const renderHeader = () => {
    if (typeof headerProps.content === "string") {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { children: headerProps.content });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: headerProps.content });
  };
  const handleClick = (e) => {
    onClick?.(e);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      className: cardClass,
      role: "presentation",
      onClick: handleClick,
      ...rest,
      children: [
        headerProps.content && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cardHeaderClass, children: [
          renderHeader(),
          headerProps.extra && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: headerProps.extra })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cardBodyClasss, children }),
        footerProps.content && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cardFooterClass, children: footerProps.content })
      ]
    }
  );
};

// THIS FILE IS AUTO GENERATED
function HiBell (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24","fill":"currentColor","aria-hidden":"true"},"child":[{"tag":"path","attr":{"fillRule":"evenodd","d":"M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z","clipRule":"evenodd"},"child":[]}]})(props);
}function HiChartBar (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24","fill":"currentColor","aria-hidden":"true"},"child":[{"tag":"path","attr":{"d":"M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75ZM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 0 1-1.875-1.875V8.625ZM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 0 1 3 19.875v-6.75Z"},"child":[]}]})(props);
}function HiCog (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24","fill":"currentColor","aria-hidden":"true"},"child":[{"tag":"path","attr":{"d":"M17.004 10.407c.138.435-.216.842-.672.842h-3.465a.75.75 0 0 1-.65-.375l-1.732-3c-.229-.396-.053-.907.393-1.004a5.252 5.252 0 0 1 6.126 3.537ZM8.12 8.464c.307-.338.838-.235 1.066.16l1.732 3a.75.75 0 0 1 0 .75l-1.732 3c-.229.397-.76.5-1.067.161A5.23 5.23 0 0 1 6.75 12a5.23 5.23 0 0 1 1.37-3.536ZM10.878 17.13c-.447-.098-.623-.608-.394-1.004l1.733-3.002a.75.75 0 0 1 .65-.375h3.465c.457 0 .81.407.672.842a5.252 5.252 0 0 1-6.126 3.539Z"},"child":[]},{"tag":"path","attr":{"fillRule":"evenodd","d":"M21 12.75a.75.75 0 1 0 0-1.5h-.783a8.22 8.22 0 0 0-.237-1.357l.734-.267a.75.75 0 1 0-.513-1.41l-.735.268a8.24 8.24 0 0 0-.689-1.192l.6-.503a.75.75 0 1 0-.964-1.149l-.6.504a8.3 8.3 0 0 0-1.054-.885l.391-.678a.75.75 0 1 0-1.299-.75l-.39.676a8.188 8.188 0 0 0-1.295-.47l.136-.77a.75.75 0 0 0-1.477-.26l-.136.77a8.36 8.36 0 0 0-1.377 0l-.136-.77a.75.75 0 1 0-1.477.26l.136.77c-.448.121-.88.28-1.294.47l-.39-.676a.75.75 0 0 0-1.3.75l.392.678a8.29 8.29 0 0 0-1.054.885l-.6-.504a.75.75 0 1 0-.965 1.149l.6.503a8.243 8.243 0 0 0-.689 1.192L3.8 8.216a.75.75 0 1 0-.513 1.41l.735.267a8.222 8.222 0 0 0-.238 1.356h-.783a.75.75 0 0 0 0 1.5h.783c.042.464.122.917.238 1.356l-.735.268a.75.75 0 0 0 .513 1.41l.735-.268c.197.417.428.816.69 1.191l-.6.504a.75.75 0 0 0 .963 1.15l.601-.505c.326.323.679.62 1.054.885l-.392.68a.75.75 0 0 0 1.3.75l.39-.679c.414.192.847.35 1.294.471l-.136.77a.75.75 0 0 0 1.477.261l.137-.772a8.332 8.332 0 0 0 1.376 0l.136.772a.75.75 0 1 0 1.477-.26l-.136-.771a8.19 8.19 0 0 0 1.294-.47l.391.677a.75.75 0 0 0 1.3-.75l-.393-.679a8.29 8.29 0 0 0 1.054-.885l.601.504a.75.75 0 0 0 .964-1.15l-.6-.503c.261-.375.492-.774.69-1.191l.735.267a.75.75 0 1 0 .512-1.41l-.734-.267c.115-.439.195-.892.237-1.356h.784Zm-2.657-3.06a6.744 6.744 0 0 0-1.19-2.053 6.784 6.784 0 0 0-1.82-1.51A6.705 6.705 0 0 0 12 5.25a6.8 6.8 0 0 0-1.225.11 6.7 6.7 0 0 0-2.15.793 6.784 6.784 0 0 0-2.952 3.489.76.76 0 0 1-.036.098A6.74 6.74 0 0 0 5.251 12a6.74 6.74 0 0 0 3.366 5.842l.009.005a6.704 6.704 0 0 0 2.18.798l.022.003a6.792 6.792 0 0 0 2.368-.004 6.704 6.704 0 0 0 2.205-.811 6.785 6.785 0 0 0 1.762-1.484l.009-.01.009-.01a6.743 6.743 0 0 0 1.18-2.066c.253-.707.39-1.469.39-2.263a6.74 6.74 0 0 0-.408-2.309Z","clipRule":"evenodd"},"child":[]}]})(props);
}function HiDocumentText (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24","fill":"currentColor","aria-hidden":"true"},"child":[{"tag":"path","attr":{"fillRule":"evenodd","d":"M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625ZM7.5 15a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 7.5 15Zm.75 2.25a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5H8.25Z","clipRule":"evenodd"},"child":[]},{"tag":"path","attr":{"d":"M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z"},"child":[]}]})(props);
}function HiHome (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24","fill":"currentColor","aria-hidden":"true"},"child":[{"tag":"path","attr":{"d":"M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z"},"child":[]},{"tag":"path","attr":{"d":"m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"},"child":[]}]})(props);
}function HiShoppingCart (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24","fill":"currentColor","aria-hidden":"true"},"child":[{"tag":"path","attr":{"d":"M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z"},"child":[]}]})(props);
}function HiUserGroup (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24","fill":"currentColor","aria-hidden":"true"},"child":[{"tag":"path","attr":{"fillRule":"evenodd","d":"M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z","clipRule":"evenodd"},"child":[]},{"tag":"path","attr":{"d":"M5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z"},"child":[]}]})(props);
}function HiUsers (props) {
  return GenIcon({"attr":{"viewBox":"0 0 24 24","fill":"currentColor","aria-hidden":"true"},"child":[{"tag":"path","attr":{"d":"M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z"},"child":[]}]})(props);
}

const {useState} = await importShared('react');
const Dashboard = () => {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  const dashboardCards = [
    {
      id: "home",
      title: "خانه و داشبورد مدیریتی",
      description: "مدیریت جریان کاری",
      icon: HiHome,
      path: "/home",
      color: "bg-blue-500"
    },
    {
      id: "singleMenu",
      title: "مالی و حسابداری",
      description: "دسترسی سریع به گزارش‌ها و تراکنش‌ها",
      icon: HiUsers,
      path: "/single-menu-view",
      color: "bg-green-500"
    },
    {
      id: "collapseMenu1",
      title: "فروش",
      description: "پیگیری سفارشات و فرصت‌ها",
      icon: HiShoppingCart,
      path: "/collapse-menu-item-view-1",
      color: "bg-purple-500"
    },
    {
      id: "collapseMenu2",
      title: "ماژول جامع خرید",
      description: "مدیریت تأمین‌کنندگان و سفارشات",
      icon: HiChartBar,
      path: "/collapse-menu-item-view-2",
      color: "bg-orange-500"
    },
    {
      id: "groupSingle",
      title: ",ماژول انبار,عملیاتی",
      description: "مرکزی برای جلوگیری از اختلالات، پس از خرید/فروش",
      icon: HiCog,
      path: "/group-single-menu-item-view",
      color: "bg-gray-500"
    },
    {
      id: "groupCollapse1",
      title: "CRM",
      description: "Group collapse menu item view 1",
      icon: HiDocumentText,
      path: "/group-collapse-menu-item-view-1",
      color: "bg-indigo-500"
    },
    {
      id: "groupCollapse2",
      title: "منابع انسانی",
      description: "مدیریت کارکنان و حقوق",
      icon: HiBell,
      path: "/group-collapse-menu-item-view-2",
      color: "bg-red-500"
    },
    {
      id: "accessDenied",
      title: "مدیریت پروژه و وظایف",
      description: "پیگیری tasks؛ آخر برای تکمیل چرخه، با لینک به تقویم/گفتگو.",
      icon: HiUserGroup,
      path: "/access-denied",
      color: "bg-teal-500"
    },
    {
      id: "groupCollapse1",
      title: "",
      description: "Group collapse menu item view 1",
      icon: HiDocumentText,
      path: "/group-collapse-menu-item-view-1",
      color: "bg-indigo-500"
    },
    {
      id: "groupCollapse2",
      title: "",
      description: "Group collapse menu item view 2",
      icon: HiBell,
      path: "/group-collapse-menu-item-view-2",
      color: "bg-red-500"
    },
    {
      id: "accessDenied",
      title: "",
      description: "Access denied page example",
      icon: HiUserGroup,
      path: "/access-denied",
      color: "bg-teal-500"
    }
  ];
  const handleCardClick = (path) => {
    navigate(path);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-gray-50 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto pt-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6", children: dashboardCards.slice(0, showAll ? dashboardCards.length : 8).map((card) => {
      const IconComponent = card.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105",
          onClick: () => handleCardClick(card.path),
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-16 h-16 mx-auto mb-4 rounded-full ${card.color} flex items-center justify-center`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconComponent, { className: "w-8 h-8 text-white" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-semibold text-gray-900 mb-2", children: card.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600 text-sm mb-4", children: card.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "solid",
                size: "sm",
                className: "w-full",
                onClick: (e) => {
                  e.stopPropagation();
                  handleCardClick(card.path);
                },
                children: "Open"
              }
            )
          ] })
        },
        card.id
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        size: "sm",
        icon: showAll ? /* @__PURE__ */ jsxRuntimeExports.jsx(TbMinus, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(TbPlus, {}),
        className: "text-gray-500",
        onClick: () => {
          setShowAll(!showAll);
        },
        children: "سایر"
      }
    ) })
  ] }) });
};

export { Dashboard as default };
