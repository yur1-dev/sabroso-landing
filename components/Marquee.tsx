export default function Marquee() {
  const words = ["Food", "Coffee", "Karaoke", "Dine-in", "Takeout", "Pizza", "Pasta", "Celebrations"];
  return (
    <div className="marquee" aria-hidden>
      <div className="track">
        {[0, 1].map((k) => (
          <div key={k} className="seq">
            {[...words, ...words].map((w, i) => <span key={i}>{w}<b>✦</b></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
