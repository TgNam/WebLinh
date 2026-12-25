export function DemoBadge() { return process.env.DEMO_MODE === "true" ? <div className="demo-badge">Bản demo · nội dung minh họa</div> : null; }
