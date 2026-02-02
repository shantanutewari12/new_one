import type { Metadata } from "next";
import { Figtree, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { ReactQueryProvider } from "@/lib/react-query";
// import { ThemeProvider } from "@/components/theme/theme-provider";
import NextAuthSessionProvider from "@/lib/next-auth/provider";

const figtree = Figtree({
    variable: "--font-figtree",
    subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
    variable: "--font-jetbrains-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Epilepsy App",
    description:
        "A comprehensive healthcare platform for managing epilepsy treatments, prescriptions, and coordination between doctors, administrators, and patients",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body className={cn(figtree.variable, jetBrainsMono.variable, "antialiased font-figtree text-sm")}>
                <ReactQueryProvider>
                    <NextAuthSessionProvider>
                        {/* Dark mode disabled - wrap children with ThemeProvider to re-enable */}
                        {/* <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange> */}
                        {children}
                        <Toaster richColors />
                        {/* </ThemeProvider> */}
                    </NextAuthSessionProvider>
                </ReactQueryProvider>
            </body>
        </html>
    );
}
