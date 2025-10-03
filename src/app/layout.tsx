import "./globals.css";
import { LanguageContextProvider } from "../Context/LanguageContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full w-full bg-white">
      <body className="w-full h-full">
        <LanguageContextProvider>{children}</LanguageContextProvider>
      </body>
    </html>
  );
}
