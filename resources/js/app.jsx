import "../css/app.css";
import "./bootstrap";

import { createInertiaApp, router } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";

const appName = import.meta.env.VITE_APP_NAME || "Laravel";

const applyFontFamily = (appearance) => {
    const fontFamily = appearance?.["appearance.font_family"] || "Inter";
    const fontStack = `"${fontFamily}", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`;
    
    let styleEl = document.getElementById("dynamic-font-styles");
    if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = "dynamic-font-styles";
        document.head.appendChild(styleEl);
    }
    
    styleEl.innerHTML = `
        :root {
            --gki-font-family: ${fontStack};
        }
        body, .gki-landing, .gki-sans, .gki-public {
            font-family: var(--gki-font-family) !important;
        }
        body *, .gki-landing *, .gki-sans *, .gki-public * {
            font-family: inherit;
        }
        .gki-landing .gki-serif,
        .gki-landing .font-serif,
        .gki-landing [style*="font-family"],
        .gki-sans .gki-serif,
        .gki-sans .font-serif,
        .gki-sans [style*="font-family"],
        .gki-public .gki-serif,
        .gki-public .font-serif,
        .gki-public [style*="font-family"] {
            font-family: var(--gki-font-family) !important;
        }
        .card, .form-control, .btn, .navbar, .sidebar {
            font-family: inherit !important;
        }
    `;
};

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx"),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        // Apply dynamic font family on boot
        if (props.initialPage?.props?.appearance) {
            applyFontFamily(props.initialPage.props.appearance);
        }

        // Keep dynamic font family updated during Inertia navigation
        router.on("success", (event) => {
            if (event.detail.page?.props?.appearance) {
                applyFontFamily(event.detail.page.props.appearance);
            }
        });

        root.render(
            <>
                <App {...props} />
                <Toaster
                    position="top-right"
                    reverseOrder={false}
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: "#363636",
                            color: "#fff",
                        },
                        success: {
                            duration: 3000,
                            iconTheme: {
                                primary: "#10B981",
                                secondary: "#fff",
                            },
                        },
                        error: {
                            duration: 4000,
                            iconTheme: {
                                primary: "#EF4444",
                                secondary: "#fff",
                            },
                        },
                    }}
                />
            </>,
        );
    },
    progress: {
        color: "#4B5563",
    },
});
