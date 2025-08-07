import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./antdoverride.css";
import theme from "./theme.json";
import { ConfigProvider } from "antd";
import ThemeProvider from "./helper/theme";
import ProtectedRoute from "./helper/ProtectedRoute";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Dashboard",
  description: "A Simple Dashboard Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ProtectedRoute>
          <ConfigProvider theme={theme}>
            <ThemeProvider>{children}</ThemeProvider>
          </ConfigProvider>
        </ProtectedRoute>
      </body>
    </html>
  );
}
