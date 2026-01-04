import { j as jsxRuntimeExports, G as LayoutContext } from './App-BPZVWMZL.js';

const LayoutBase = (props) => {
  const {
    children,
    className,
    adaptiveCardActive,
    type,
    pageContainerReassemble
  } = props;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    LayoutContext.Provider,
    {
      value: { adaptiveCardActive, pageContainerReassemble, type },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, children })
    }
  );
};

export { LayoutBase as L };
