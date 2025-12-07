import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Anuttra Preschool",
  description: "Where Little Minds Shine",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>

        <footer className="site-footer">
          <div className="container">
            <div style={{display:'flex', gap:20, alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap'}}>
              <div>
                <h4 style={{color:'var(--secondary)'}}>Anuttra Preschool</h4>
                <p>123 Bright Start Lane</p>
              </div>
              <div>
                <h4 style={{color:'var(--secondary)'}}>Quick Links</h4>
                <p>Programs • Admissions • Contact</p>
              </div>
              <div>
                <h4 style={{color:'var(--secondary)'}}>Contact</h4>
                <p>info@anuttrapreschool.com</p>
              </div>
            </div>
            <div style={{textAlign:'center', marginTop:18, opacity:0.8}}>&copy; {new Date().getFullYear()} Anuttra Preschool</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
