import Link from "next/link";

const programs = [
  { title: "Pre-Nursery", age: "1.5–2.5 yrs" },
  { title: "Nursery", age: "2.5–3.5 yrs" },
  { title: "Junior KG", age: "3.5–4.5 yrs" },
  { title: "Senior KG", age: "4.5–6 yrs" },
];

export default function ProgramsGrid() {
  return (
    <div className="program-grid" style={{ marginTop: 12 }}>
      {programs.map((p) => (
        <div key={p.title} className="program-card">
          <h4>{p.title}</h4>
          <p style={{ color: "var(--muted)", marginBottom: 12 }}>
            Age: {p.age}
          </p>
        
          {/* ✅ Link WITHOUT <a> */}
          {/* <Link
            href="/enroll"
            style={{ color: "var(--primary)", fontWeight: 700 }}
          >
            Apply →
          </Link> */}
        </div>
      ))}
    </div>
  );
}
