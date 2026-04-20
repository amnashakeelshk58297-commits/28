import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 My Simple Product App</h1>

      <Link href="/products">
        <button style={{ padding: "10px", marginTop: "20px" }}>
          View Products
        </button>
      </Link>
    </div>
  );
}