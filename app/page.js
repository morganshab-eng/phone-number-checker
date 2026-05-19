export default function Home() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Phone Number Checker</h1>

      <p>Enter a phone number to see if it is a VoIP or text app number.</p>

      <input
        type="text"
        placeholder="Enter phone number"
        style={{
          padding: "10px",
          width: "250px",
          marginBottom: "10px",
          display: "block"
        }}
      />

      <button
        style={{
          padding: "10px 20px",
          cursor: "pointer"
        }}
      >
        Check Number
      </button>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          border: "1px solid #ccc"
        }}
      >
        <strong>Results will appear here.</strong>
      </div>
    </main>
  );
          }
