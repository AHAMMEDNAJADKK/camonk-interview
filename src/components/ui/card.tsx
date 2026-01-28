export function Card({ children, onClick }: any) {
  return (
    <div
      onClick={onClick}
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      {children}
    </div>
  );
}
