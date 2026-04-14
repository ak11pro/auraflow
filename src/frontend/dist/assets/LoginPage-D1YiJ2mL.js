const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-D0XIDZDC.js","assets/index-72IJiV0A.js","assets/index-CnDGW58R.css"])))=>i.map(i=>d[i]);
import { u as useNavigate, b as useInternetIdentity, r as reactExports, j as jsxRuntimeExports, _ as __vitePreload } from "./index-72IJiV0A.js";
import { A as AuraMascot } from "./AuraMascot-XYIJ-4ej.js";
import { u as useAuth } from "./useAuth-CeAobTRa.js";
function FocusInput({
  id,
  type,
  placeholder,
  label,
  value,
  onChange,
  onFocus,
  onBlur,
  "data-ocid": dataOcid
}) {
  const [focused, setFocused] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: id,
        className: "text-xs font-body px-1",
        style: { color: "rgba(160,167,192,0.8)" },
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id,
          type,
          placeholder,
          value,
          onChange: (e) => onChange(e.target.value),
          onFocus: () => {
            setFocused(true);
            onFocus == null ? void 0 : onFocus();
          },
          onBlur: () => {
            setFocused(false);
            onBlur == null ? void 0 : onBlur();
          },
          className: "w-full px-4 py-3.5 rounded-2xl text-sm text-foreground font-body placeholder:text-muted-foreground/40 outline-none",
          style: {
            background: "rgba(255,255,255,0.05)",
            border: focused ? "1px solid rgba(124,77,255,0.7)" : "1px solid rgba(124,77,255,0.18)",
            boxShadow: focused ? "0 0 0 3px rgba(124,77,255,0.15), 0 0 16px rgba(124,77,255,0.1)" : "none",
            transition: "border-color 0.2s ease, box-shadow 0.2s ease"
          },
          "data-ocid": dataOcid
        }
      ),
      focused && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full",
          style: {
            background: "oklch(0.62 0.22 270)",
            boxShadow: "0 0 6px oklch(0.62 0.22 270)"
          }
        }
      )
    ] })
  ] });
}
function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, login, isLoading } = useAuth();
  const { loginStatus } = useInternetIdentity();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [mascotState, setMascotState] = reactExports.useState("idle");
  const [shakeKey, setShakeKey] = reactExports.useState(0);
  const cardRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (isAuthenticated && loginStatus === "success") {
      setMascotState("success");
      setTimeout(() => navigate({ to: "/home" }), 600);
    }
  }, [isAuthenticated, loginStatus, navigate]);
  function handlePasswordFocus() {
    setMascotState("password");
  }
  function handlePasswordBlur() {
    if (mascotState === "password") setMascotState("idle");
  }
  function handleEmailFocus() {
    if (mascotState !== "error" && mascotState !== "success")
      setMascotState("idle");
  }
  async function handleLogin() {
    setMascotState("idle");
    try {
      await login();
    } catch {
      setMascotState("error");
      setShakeKey((k) => k + 1);
      setTimeout(() => setMascotState("idle"), 1200);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh flex flex-col items-center justify-between px-5 pt-10 pb-8",
      style: {
        background: "linear-gradient(160deg, #0B0F1A 0%, #0D1128 55%, #0B1530 100%)"
      },
      "data-ocid": "login-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 60% 40% at 50% 28%, rgba(124,77,255,0.18) 0%, rgba(0,229,255,0.04) 55%, transparent 80%)"
            }
          }
        ),
        [
          { x: 5, y: 15, s: 2, c: "rgba(124,77,255,0.6)", d: 4.5 },
          { x: 92, y: 25, s: 2, c: "rgba(0,229,255,0.5)", d: 5.2 },
          { x: 10, y: 70, s: 3, c: "rgba(200,180,255,0.4)", d: 4.8 },
          { x: 88, y: 72, s: 2, c: "rgba(124,77,255,0.5)", d: 6 },
          { x: 50, y: 5, s: 2, c: "rgba(0,229,255,0.6)", d: 5.5 }
        ].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed rounded-full pointer-events-none",
            style: {
              width: `${p.s}px`,
              height: `${p.s}px`,
              background: p.c,
              top: `${p.y}%`,
              left: `${p.x}%`,
              animation: `particle-float ${p.d}s ease-in-out infinite`
            }
          },
          `lp-${p.x}-${p.y}`
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5 relative z-10 w-full max-w-sm animate-fade-up", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 rounded-full pointer-events-none",
                style: {
                  background: "radial-gradient(circle, rgba(124,77,255,0.35) 0%, rgba(0,229,255,0.1) 50%, transparent 75%)",
                  transform: "scale(1.6)",
                  filter: "blur(12px)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: mascotState === "error" ? { animation: "login-shake 0.4s ease-in-out" } : {},
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AuraMascot,
                  {
                    size: 140,
                    isPasswordMode: mascotState === "password",
                    isError: mascotState === "error",
                    isSuccess: mascotState === "success",
                    animate: true
                  }
                )
              },
              `mascot-${shakeKey}`
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-[1.85rem] font-bold font-display text-foreground tracking-tight leading-tight", children: [
              "Welcome to AuraFlow",
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  style: {
                    color: "oklch(0.68 0.21 188)",
                    filter: "drop-shadow(0 0 6px rgba(0,229,255,0.7))"
                  },
                  children: [
                    " ",
                    "✨"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-sm text-muted-foreground font-body", children: "Find calm. Build focus. Grow daily." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: cardRef,
            className: "relative z-10 w-full max-w-sm flex flex-col gap-4 p-6 rounded-3xl animate-fade-up",
            style: {
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(124,77,255,0.2)",
              boxShadow: "0 24px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
              animationDelay: "0.15s"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FocusInput,
                {
                  id: "login-email",
                  type: "email",
                  placeholder: "you@example.com",
                  label: "Email address",
                  value: email,
                  onChange: setEmail,
                  onFocus: handleEmailFocus,
                  "data-ocid": "login-email"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FocusInput,
                {
                  id: "login-password",
                  type: "password",
                  placeholder: "Your password",
                  label: "Password",
                  value: password,
                  onChange: setPassword,
                  onFocus: handlePasswordFocus,
                  onBlur: handlePasswordBlur,
                  "data-ocid": "login-password"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 my-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-1 h-px",
                    style: { background: "rgba(255,255,255,0.08)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/60", children: "or" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-1 h-px",
                    style: { background: "rgba(255,255,255,0.08)" }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleLogin,
                  disabled: isLoading,
                  className: "btn-primary w-full flex items-center justify-center gap-3 font-display font-semibold text-sm disabled:opacity-60",
                  "data-ocid": "login-ii-btn",
                  "aria-label": "Continue with Internet Identity",
                  children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Connecting..." })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg leading-none", children: "🌐" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Continue with Internet Identity" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    __vitePreload(async () => {
                      const { toast } = await import("./index-D0XIDZDC.js");
                      return { toast };
                    }, true ? __vite__mapDeps([0,1,2]) : void 0).then(
                      ({ toast }) => toast("Google login coming soon 🌐", {
                        description: "Use Internet Identity to sign in for now."
                      })
                    );
                  },
                  className: "w-full flex items-center justify-center gap-3 font-display font-semibold text-sm transition-all active:scale-95",
                  style: {
                    height: "52px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.95)",
                    color: "#1a1a2e",
                    border: "1px solid rgba(255,255,255,0.15)",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.3)"
                  },
                  "data-ocid": "login-google-btn",
                  "aria-label": "Continue with Google",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
                          fill: "#4285F4"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
                          fill: "#34A853"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
                          fill: "#FBBC05"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
                          fill: "#EA4335"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Continue with Google" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs text-center font-body",
                  style: { color: "rgba(160,167,192,0.5)" },
                  children: "Secure, private login powered by Internet Computer"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs font-body",
            style: { color: "rgba(160,167,192,0.4)" },
            children: "By continuing, you agree to our Terms & Privacy Policy"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes login-shake {
          0%, 100% { transform: translateX(0); }
          18% { transform: translateX(-8px) rotate(-2deg); }
          36% { transform: translateX(8px) rotate(2deg); }
          54% { transform: translateX(-5px) rotate(-1deg); }
          72% { transform: translateX(5px) rotate(1deg); }
        }
        @keyframes particle-float {
          0%, 100% { transform: translateY(0px); opacity: 0.5; }
          50% { transform: translateY(-14px); opacity: 1; }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      ` })
      ]
    }
  );
}
export {
  LoginPage as default
};
