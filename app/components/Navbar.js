// // app/components/Navbar.js
// import Link from "next/link";

// export default function Navbar() {
//   return (
//     <header className="site-header">
//       <div className="container inner">
//         <div className="brand">
//           <div className="title">
//             Anuttra <span className="accent">Preschool</span>
//           </div>
//           <div className="tag">Where Little Minds Shine</div>
//         </div>

//         <nav className="nav-links" aria-label="Main">
//           <Link href="/" className="nav-link">
//             Home
//           </Link>
//           <Link href="/programs" className="nav-link">
//             Programs
//           </Link>
//           <Link href="/about" className="nav-link">
//             About Us
//           </Link>
//           <Link href="/gallery" className="nav-link">
//             Gallery
//           </Link>
//           <Link href="/enroll" className="nav-link">
//             Admissions
//           </Link>
//           {/* <Link href="/" className="nav-link">Contact</Link> */}
//         </nav>

//         <div>
//           <Link href="/enroll" className="btn-apply btn-apply-pop">
//             Apply
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// }
// app/components/Navbar.js
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container inner">
        {/* Brand */}
        <div className="brand">
          <div className="title">
            Anuttra <span className="accent">Preschool</span>
          </div>
          <div className="tag">Where Little Minds Shine</div>
        </div>

        {/* Desktop nav */}
        <nav className="nav-links desktop-nav" aria-label="Main">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/programs" className="nav-link">Programs</Link>
          <Link href="/about" className="nav-link">About Us</Link>
          <Link href="/gallery" className="nav-link">Gallery</Link>
          <Link href="/enroll" className="nav-link">Admissions</Link>
        </nav>

        {/* Apply button (desktop) */}
        <div className="desktop-apply">
          <Link href="/enroll" className="btn-apply btn-apply-pop">
            Apply
          </Link>
        </div>

        {/* Hamburger (mobile) */}
        <button
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mobile-nav">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/programs" onClick={() => setOpen(false)}>Programs</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About Us</Link>
          <Link href="/gallery" onClick={() => setOpen(false)}>Gallery</Link>
          <Link href="/enroll" onClick={() => setOpen(false)}>Admissions</Link>

          <Link
            href="/enroll"
            className="mobile-apply"
            onClick={() => setOpen(false)}
          >
            Apply Now
          </Link>
        </div>
      )}
    </header>
  );
}
