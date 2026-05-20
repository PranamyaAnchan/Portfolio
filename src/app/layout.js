import { Poppins } from "next/font/google";
import "./globals.css";


const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400','500','600','700'],
})

export const metadata = {
  title: "K Pranamya Anchan",
  description: "UI/UX Designer & Frontend Developer Portfolio",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
    <head>
        <meta
          name="google-site-verification"
          content="uYsRgFBIlQGm03skoy8rjCovr6nEJkqo2_jTW46DhTY"
        />
      </head>
      <body className={`${poppins.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}
