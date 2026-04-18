export const metadata = {
  title: "Marketing Budget Dashboard",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ background: "#0A0A0A", color: "white", fontFamily: "sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
