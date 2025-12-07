export default function WhyUs(){
  const cards = [
    {title:'Safety', body:'Secure campus, verified staff, strict pickup protocols, and a focus on child well-being.', emoji:'🛡️', color:'var(--secondary)'},
    {title:'Curriculum', body:'Play & inquiry-based learning designed to foster curiosity and critical thinking.', emoji:'🧠', color:'var(--primary)'},
    {title:'Wellness', body:'Healthy meals, structured hygiene routines, and active outdoor time for holistic development.', emoji:'🍎', color:'var(--secondary)'},
  ];
  return (
    <section className="why">
      <div className="container">
        <h2 style={{fontSize:32}}>Why Parents Choose Anuttra</h2>
        <div className="why-grid" style={{marginTop:18}}>
          {cards.map((c)=>(
            <div key={c.title} className="why-card" style={{borderTopColor:c.color}}>
              <div className="icon">{c.emoji}</div>
              <h3>{c.title}</h3>
              <p style={{color:'var(--muted)'}}>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
