import { useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

export default function LoginPage() {
  const { login } = useAuth();
  // Pastikan hook selalu di deklarasikan terlebih dahulu!
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleClick = () => {
    login(email, password);

    // Pendekatan imperatif untuk melakukan redirect
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col justify-center gap-4 max-w-xl w-full mx-auto px-4 sm:px-8 py-6">
        {/* Header */}
        <header>
          <h1>Masuk</h1>
          <p>Masuk untuk melihat riwayat pesanan dan mengelola profilmu.</p>
        </header>

        {/* Form element */}
        <form className="flex flex-col gap-4 border border-line px-6 py-8 rounded-xl">
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold" htmlFor="input-email">
              Email
            </label>
            <input
              id="input-email"
              placeholder="nama@gmail.com"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="text-ink-muted p-2.5 rounded-md"
            ></input>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold" htmlFor="input-password">
              Password
            </label>
            <input
              id="input-password"
              type="password"
              placeholder="nama@gmail.com"
              name="email"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="text-ink-muted p-2.5 rounded-md"
            ></input>
          </div>

          <button
            onClick={handleClick}
            className="bg-brand hover:bg-brand-hover rounded-xl py-4 px-4 text-sm text-on-brand font-semibold transition-colors"
          >
            Masuk
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
