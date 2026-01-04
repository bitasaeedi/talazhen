import React, { useState } from "react";
import {
  Stack,
  TextField,
  PrimaryButton,
  DefaultButton,
  mergeStyleSets,
  initializeIcons,
} from "@fluentui/react";
import BackgroundTrianglesSVG from "./BackgroundTrianglesSVG";

initializeIcons();

const classes = mergeStyleSets({
  container: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    padding: "80px 18px 0",
    justifyContent: "flex-start",
  },
  content: {
    flex: "1 1 auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "flex-start",
    marginTop: -40, // pull up so triangles overlap
  },
  card: {
    background: "transparent",
    padding: "12px 10px 30px",
    color: "#fff",
  },
  inputWrap: {
    marginTop: 12,
    position: "relative",
  },
  buttonWrap: {
    marginTop: 18,
  },
  bottomSpacer: {
    flex: "0 0 48px",
  },
  countdownText: {
    // textAlign: "center",
    color: "rgba(255,255,255,0.95)",
    fontWeight: 400,
    direction: "rtl" as const,
    fontSize: 15,
    marginBottom: 8,
  },
  smallText: {
    color: "rgba(255,255,255,0.85)",
    textDecoration: "underline",
    fontSize: 15,
    direction: "rtl" as const,
    textAlign: "right",
  },
  timeText: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 14,
    fontWeight: 600,
    direction: "rtl" as const,
    textAlign: "left",
  },
});

export const SignUpMobileWithTriangles: React.FC = () => {
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      alert("Code submitted: " + code);
    }, 800);
  };

  return (
    <div
      style={{ height: "100%", position: "relative", background: "#475569" }}
    >
      {/* top triangles block */}
      <BackgroundTrianglesSVG  />

      <div className={classes.container} dir="rtl">
        <div className={classes.content}>
          <div className={classes.card}>
            <div className={classes.countdownText}>
              کد ثبت نام به شماره تلفن 0912xxxxxxx ارسال شد
            </div>
            <div style={{ display: "flex", flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", marginTop: 8, marginBottom: 18 }}>
              <div className={classes.timeText}>۴:۴۵</div>
              <div className={classes.smallText}>ویرایش تلفن</div>
            </div>

            <div className={classes.inputWrap}>
              <div
                style={{
                  color: "rgba(255,255,255,0.9)",
                  fontSize: 13,
                  marginBottom: 8,
                  textAlign: "right",
                  fontWeight: 400,
                  position: "absolute",
                  right: 5,
                  top: -10,
                  // backgroundColor: "#2D313A",
                  padding: "0 12px",
                }}
              >
                کد ارسالی
              </div>
              <TextField
                value={code}
                onChange={(_, v) => setCode(v || "")}
                styles={{
                  fieldGroup: {
                    borderRadius: 8,
                    borderColor: "rgba(255,255,255,0.4)",
                    backgroundColor: "transparent",
                    height: "48px",
                    borderWidth: 1,
                    borderStyle: "solid",
                  },
                  root: { width: "100%" },
                  field: {
                    color: "rgba(255,255,255,0.9)",
                    fontSize: 15,
                    padding: "0 12px",
                  },
                }}
              />
            </div>

            <div className={classes.buttonWrap}>
              <PrimaryButton
                text={submitting ? "در حال ارسال..." : "ثبت"}
                // onClick={onSubmit}
                styles={{
                  root: {
                    marginTop: 18,
                    width: "100%",
                    borderRadius: 8,
                    padding: "12px 0",
                    backgroundColor: "#2D313A",
                    border: "none",
                    minHeight: "48px",
                    ":hover": {
                      backgroundColor: "#2D313A",
                    },
                    ":active": {
                      backgroundColor: "#2D313A",
                    },
                  },
                  label: {
                    color: "rgba(255,255,255,0.9)",
                    fontSize: 15,
                    fontWeight: 400,
                  },
                }}
              />
            </div>

            <div style={{ height: 20 }} />
          </div>

          <div className={classes.bottomSpacer} />
        </div>
      </div>
    </div>
  );
};

export default SignUpMobileWithTriangles;
