import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Home() {
  return (
    <div
      style={{
        display: "grid",
        placeItems: "center",
        height: "100vh",
        margin: -8,
        fontSize: "4rem",
        textAlign: "center",
      }}
    >
      <Confetti recycle={false} />
      🚧 Quebrado de propósito
    </div>
  );
}
