export default function SpainConcertTicketsApp() {
  const concerts = [
    {
      id: 1,
      artist: "Rosalía",
      city: "Barcelona",
      venue: "Palau Sant Jordi",
      date: "June 12, 2026",
      price: 89,
      image:
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      artist: "David Guetta",
      city: "Madrid",
      venue: "WiZink Center",
      date: "July 4, 2026",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 3,
      artist: "Coldplay Tribute Night",
      city: "Valencia",
      venue: "Valencia Arena",
      date: "August 19, 2026",
      price: 65,
      image:
        "https://images.unsplash.com/photo-1503095396549-807759245b35?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 4,
      artist: "Flamenco Festival",
      city: "Seville",
      venue: "Teatro Central",
      date: "September 1, 2026",
      price: 55,
      image:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const styles = {
    page: {
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(to bottom, #ffe4e6, #fff7ed, #ffffff)",
      color: "#111827",
    },
    header: {
      backgroundColor: "#dc2626",
      color: "white",
      padding: "20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    button: {
      backgroundColor: "white",
      color: "#dc2626",
      padding: "10px 20px",
      borderRadius: "12px",
      border: "none",
      fontWeight: "bold",
      cursor: "pointer",
    },
    hero: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "40px",
      padding: "50px",
      maxWidth: "1200px",
      margin: "0 auto",\    },
    heroTitle: {
      fontSize: "48px",
      fontWeight: "bold",
    },
    searchBar: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "10px",
      padding: "20px",
      maxWidth: "1200px",
      margin: "0 auto",
      background: "white",
      borderRadius: "20px",
    },
    input: {
      padding: "10px",
      borderRadius: "10px",
      border: "1px solid #ccc",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "20px",
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "40px",
    },
    card: {
      background: "white",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    },
    cardImage: {
      width: "100%",
      height: "180px",
      objectFit: "cover",
    },
    cardBody: {
      padding: "15px",
    },
    price: {
      color: "#dc2626",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1>Spain Concert Tickets</h1>
          <p>Book tickets for live events in Spain</p>
        </div>
        <button style={styles.button}>My Tickets</button>
      </header>

      <section style={styles.hero}>
        <div>
          <h2 style={styles.heroTitle}>Experience Live Music Across Spain</h2>
          <p>Discover concerts and festivals in Spain</p>
        </div>
      </section>

      <section style={styles.searchBar}>
        <input style={styles.input} placeholder="Search artist" />
        <input style={styles.input} placeholder="City" />
        <input style={styles.input} type="date" />
        <button style={{ ...styles.button, backgroundColor: "#dc2626", color: "white" }}>
          Search
        </button>
      </section>

      <section style={styles.grid}>
        {concerts.map((c) => (
          <div key={c.id} style={styles.card}>
            <img src={c.image} style={styles.cardImage} />
            <div style={styles.cardBody}>
              <h3>{c.artist}</h3>
              <p>{c.city}</p>
              <p>{c.venue}</p>
              <p>{c.date}</p>
              <p style={styles.price}>€{c.price}</p>
              <button style={{ ...styles.button, backgroundColor: "#dc2626", color: "white" }}>
                Book Ticket
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
