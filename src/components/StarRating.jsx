

export default function StarRating({ rating, onChange }) {
  return (
    <div style={{ display:"flex", justifyContent:"center", gap:12, marginBottom:25 }}>
      {[1,2,3,4,5].map(v => (
        <i
          key={v}
          className={v <= rating ? "fas fa-star" : "far fa-star"}
          data-value={v}
          style={{ fontSize:"2.2rem", color: v <= rating ? "#ffd700" : "#e2e8f0", cursor:"pointer" }}
          onClick={() => onChange(v)}
        />
      ))}
    </div>
  );
}
