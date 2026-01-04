import { u as useLocaleStore, j as jsxRuntimeExports, c as classNames, L as LAYOUT_COLLAPSIBLE_SIDE } from './App-ru0hQtRT.js';
import { S as SideNav, a as SideNavToggle } from './SideNavToggle-DwDTSqAN.js';
import { w as withHeaderItem, u as useResponsive, H as Header, U as UserDropdown, M as MobileNav } from './UserProfileDropdown-DMV7mhMM.js';
import { L as LayoutBase } from './LayoutBase-oz7NwVKn.js';
import { importShared } from './__federation_fn_import-DcspqgVC.js';
import { A as Avatar, D as Dropdown } from './index-COJ0Yonj.js';
import { H as HiCheck } from './CloseButton-BAuB563Q.js';

const {useMemo} = await importShared('react');
const languageList = [
  { label: "فارسی", value: "fa", flag: "FA" },
  { label: "English", value: "en", flag: "US" }
];
const _LanguageSelector = ({ className }) => {
  const { currentLang: locale, setLang } = useLocaleStore((state) => state);
  const selectLangFlag = useMemo(() => {
    return languageList.find((lang) => lang.value === locale)?.flag;
  }, [locale]);
  const selectedLanguage = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: classNames(className, "flex items-center"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Avatar,
    {
      size: 24,
      shape: "circle",
      src: `/img/countries/${selectLangFlag}.png`
    }
  ) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown, { renderTitle: selectedLanguage, placement: "bottom-end", children: languageList.map((lang) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Dropdown.Item,
    {
      className: "justify-between",
      eventKey: lang.label,
      onClick: () => setLang(lang.value),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Avatar,
            {
              size: 18,
              shape: "circle",
              src: `/img/countries/${lang.flag}.png`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ltr:ml-2 rtl:mr-2", children: lang.label })
        ] }),
        locale === lang.value && /* @__PURE__ */ jsxRuntimeExports.jsx(HiCheck, { className: "text-emerald-500 text-lg" })
      ]
    },
    lang.label
  )) });
};
const LanguageSelector = withHeaderItem(_LanguageSelector);

const CollapsibleSide = ({ children }) => {
  const { larger, smaller } = useResponsive();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    LayoutBase,
    {
      type: LAYOUT_COLLAPSIBLE_SIDE,
      className: "app-layout-collapsible-side flex flex-auto flex-col",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-auto min-w-0", children: [
        larger.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(SideNav, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-auto min-h-screen min-w-0 relative w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Header,
            {
              className: "shadow-sm dark:shadow-2xl",
              headerStart: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                smaller.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(MobileNav, {}),
                larger.lg && /* @__PURE__ */ jsxRuntimeExports.jsx(SideNavToggle, {})
              ] }),
              headerEnd: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageSelector, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserDropdown, { hoverable: false })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full flex flex-auto flex-col", children })
        ] })
      ] })
    }
  );
};

export { CollapsibleSide as default };
