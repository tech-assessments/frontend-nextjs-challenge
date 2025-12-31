import Header from "@/components/layout/Header";
import BootstrapClient from "@/components/libraries/Bootstrap";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <div className="container my-3 my-md-5">
          <div className="row">{children}</div>
        </div>
        <BootstrapClient />
      </body>
    </html>
  );
}
