import "./globals.css";

export const metadata = {
  title: "BOTNEX HOST",
  description: "Manage your Discord and Telegram bot projects."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
