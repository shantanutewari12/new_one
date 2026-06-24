"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
    const { theme = "system" } = useTheme();

    return (
        <Sonner
            theme={theme as ToasterProps["theme"]}
            className="toaster group"
            style={
                {
                    "--normal-bg": "var(--card)",
                    "--normal-text": "var(--card-foreground)",
                    "--normal-border": "var(--border)",

                    // Lighter Success color theme (emerald green tint)
                    "--success-bg": "oklch(0.985 0.015 145)",
                    "--success-text": "oklch(0.45 0.15 145)",
                    "--success-border": "oklch(0.92 0.03 145 / 40%)",

                    // Lighter Error color theme (red tint)
                    "--error-bg": "oklch(0.985 0.015 25)",
                    "--error-text": "oklch(0.45 0.15 25)",
                    "--error-border": "oklch(0.92 0.03 25 / 40%)",

                    // Lighter Info color theme (blue tint)
                    "--info-bg": "oklch(0.985 0.015 250)",
                    "--info-text": "oklch(0.45 0.15 250)",
                    "--info-border": "oklch(0.92 0.03 250 / 40%)",

                    // Lighter Warning color theme (amber tint)
                    "--warning-bg": "oklch(0.985 0.015 75)",
                    "--warning-text": "oklch(0.45 0.15 75)",
                    "--warning-border": "oklch(0.92 0.03 75 / 40%)",
                } as React.CSSProperties
            }
            toastOptions={{
                classNames: {
                    toast: "group toast group-[.toaster]:bg-card group-[.toaster]:text-card-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg group-[.toaster]:rounded-xl group-[.toaster]:p-4",
                    description: "group-[.toast]:text-muted-foreground",
                    actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                    cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
                    success:
                        "group-[.toast]:bg-[var(--success-bg)] group-[.toast]:text-[var(--success-text)] group-[.toast]:border-[var(--success-border)]",
                    error: "group-[.toast]:bg-[var(--error-bg)] group-[.toast]:text-[var(--error-text)] group-[.toast]:border-[var(--error-border)]",
                    info: "group-[.toast]:bg-[var(--info-bg)] group-[.toast]:text-[var(--info-text)] group-[.toast]:border-[var(--info-border)]",
                    warning:
                        "group-[.toast]:bg-[var(--warning-bg)] group-[.toast]:text-[var(--warning-text)] group-[.toast]:border-[var(--warning-border)]",
                },
            }}
            {...props}
        />
    );
};

export { Toaster };
