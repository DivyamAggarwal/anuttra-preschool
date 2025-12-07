"use client";
import WhyUs from "./components/Whyus";
import ProgramsGrid from "./components/ProgramGrid";
import ProgramTabs from "./components/ProgramTabs";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">Where Little Minds Shine</div>
            <h1>
              Anuttra Preschool:{" "}
              <span style={{ color: "var(--primary)" }}>
                Early learning rooted in love, care, play and discovery
              </span>
            </h1>
            <p>
              We offer a warm and nurturing environment with a play-based
              learning approach that inspires curiosity and joyful discovery.
              Our program focuses on early social skills, creativity, and
              confidence—ensuring every child feels safe, valued, and excited to
              learn each day.
            </p>

            <div style={{ marginTop: 20 }}>
              <a
                href="/enroll"
                className="btn-apply"
                style={{ background: "var(--primary)", color: "#fff" }}
              >
                Apply for Enrollment
              </a>
            </div>
          </div>

          <div>
            <div className="card-image">
              <img src="image.jpg" alt="Happy preschool class" />
              <div
                style={{
                  position: "absolute",
                  bottom: 16,
                  left: 18,
                  color: "#fff",
                  fontWeight: 700,
                }}
              >
                {/* Happy Preschool Class */}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyUs />
      <section className="programs container" style={{ paddingTop: 20 }}>
        <h2 style={{ textAlign: "center", fontSize: 32, marginBottom: 18 }}>
          Our Educational Programs
        </h2>
        <ProgramsGrid />
        {/* <ProgramTabs /> */}
      </section>
      {/* <video
        src="i1.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="hero-video"
        poster="/images/video-poster.jpg"
      >
        Your browser does not support the video tag.
      </video> */}

      <section className="enroll-hero">
        <div className="container">
          <h2 style={{ fontSize: 32, marginBottom: 8 }}>
            Ready to Apply to Anuttra Preschool?
          </h2>
          {/* <p style={{ opacity: 0.9 }}>
            Limited spaces available for the upcoming school year. Fill out the
            inquiry form below to schedule a tour.
          </p> */}
        </div>
        <div className="apply-btn-wrap">
          <Link href="/enroll" className="apply-btn">
            <span>Apply for Enrollment</span>
            <span className="arrow">→</span>
          </Link>
        </div>
      </section>
      {/* <div className="enroll-form-wrap container">
        <form onSubmit={(e)=>{ e.preventDefault(); alert('Form submitted (demo)'); e.target.reset(); }}>
          <div className="form-row">
            <div className="field"><label>Parent/Guardian Name</label><input className="input" placeholder="Jane Doe" required/></div>
            <div className="field"><label>Child's Name</label><input className="input" placeholder="Max Doe"/></div>
          </div>
          <div className="form-row">
            <div className="field"><label>Email Address</label><input className="input" type="email" placeholder="jane@example.com"/></div>
            <div className="field"><label>Phone Number</label><input className="input" placeholder="(555) 123-4567"/></div>
          </div>
          <div style={{marginTop:12}}>
            <label>Questions or Comments?</label>
            <textarea className="input" placeholder="Tell us about your child..."></textarea>
          </div>
          <div style={{marginTop:12}}><button className="btn-apply" style={{background:'var(--secondary)'}}>Submit Application Inquiry</button></div>
        </form>
      </div> */}
    </>
  );
}
