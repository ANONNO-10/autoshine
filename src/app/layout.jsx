import "./globals.css";

export const metadata = {
  title: "AutoShine",
  description: "Car service booking platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
