// app/components/Navbar.js
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container inner">
        <div className="brand">
          <div className="title">
            Anuttra <span className="accent">Preschool</span>
          </div>
          <div className="tag">Where Little Minds Shine</div>
        </div>

        <nav className="nav-links" aria-label="Main">
          <Link href="/" className="nav-link">
            Home
          </Link>
          <Link href="/programs" className="nav-link">
            Programs
          </Link>
          <Link href="/about" className="nav-link">
            About Us
          </Link>
          <Link href="/gallery" className="nav-link">
            Gallery
          </Link>
          <Link href="/enroll" className="nav-link">
            Admissions
          </Link>
          {/* <Link href="/" className="nav-link">Contact</Link> */}
        </nav>

        <div>
          <Link href="/enroll" className="btn-apply btn-apply-pop">
            Apply
          </Link>
        </div>
      </div>
    </header>
  );
}
