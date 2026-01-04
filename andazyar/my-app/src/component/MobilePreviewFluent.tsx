import React from "react";
import { mergeStyleSets } from "office-ui-fabric-react";

export interface MobilePreviewFluentProps {
  width?: number | string;
  height?: number | string;
  children?: React.ReactNode;
}

const classNames = mergeStyleSets({
  wrapper: {
    minHeight: "100vh",
    minWidth: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "",
    padding: 24,
    boxSizing: "border-box",
  },
  device: {
    background: "linear-gradient(180deg, #ffffff, #fbfbfb)",
    borderRadius: 28,
    boxShadow: "0 12px 30px rgba(0, 0, 0, 0.18)",
    border: "1px solid rgba(0, 0, 0, 0.06)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  screen: {
    flex: "1 1 auto",
    background: "#ffffff",
    height: "100%",
    width: "100%",
    overflowY: "auto",
    WebkitOverflowScrolling: "touch",
    boxSizing: "border-box",
    padding: 16,
  },
});


export const MobilePreviewFluent: React.FC<MobilePreviewFluentProps> = ({
  width = 375,
  height = 812,
  children,
}) => {
  const norm = (v: number | string) =>
    typeof v === "number" ? `${v}px` : v;

  return (
    <div className={classNames.wrapper}>
      <div
        className={classNames.device}
        style={{ width: norm(width), height: norm(height) }}
        role="region"
        aria-label="mobile-preview"
      >
        <div className={classNames.screen}>{children}</div>
      </div>
    </div>
  );
};

export default MobilePreviewFluent;