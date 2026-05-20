import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "K Pranamya Anchan",
  description: "Passionate UI/UX Designer and Frontend Developer focused on creating clean, minimal and user-friendly digital experiences.",
  icons: {
    icon: "/icon.png",
  },
  verification: {
    google: "uYsRgFBIlQGm03skoy8rjCovr6nEJkqo2_jTW46DhTY",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${poppins.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
