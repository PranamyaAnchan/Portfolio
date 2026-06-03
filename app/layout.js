import './globals.css'

export const metadata = {
  title: 'K Pranamya Anchan — UI/UX Designer',
  description:
    'Portfolio of K Pranamya Anchan — crafting thoughtful digital experiences from Mangalore, India.',
      icons: {
        icon: "/icon.png",
      },
      verification: {
        google: "uYsRgFBIlQGm03skoy8rjCovr6nEJkqo2_jTW46DhTY",
      },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}