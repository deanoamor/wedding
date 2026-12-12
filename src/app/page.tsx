import "./home.css";
import { Home as HomePage } from "@/components/home/Home";

export default function Home() {
  return (
    <div className="lp" style={{ background: "#fff" }}>
      <main>
        <HomePage />
      </main>
    </div>
  );
}
