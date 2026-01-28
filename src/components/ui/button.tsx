export function Button({ children }: any) {
  return (
    <button
      style={{
        padding: "8px 12px",
        background: "black",
        color: "white",
        borderRadius: "6px",
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}
