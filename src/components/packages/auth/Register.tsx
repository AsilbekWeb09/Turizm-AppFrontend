import { useState } from "react";
import { useNavigate } from "react-router-dom";

type RegisterForm = {
  name: string;
  email: string;
  password: string;
};

export default function Register() {
  const navigate = useNavigate();   // <<< MANA SHU YETISHMAYOTGANDI

  const [form, setForm] = useState<RegisterForm>({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setError("Iltimos, ism, login va parolni to‘ldiring!");
      return;
    }

    navigate("/profile", { state: form });
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={title}>Ro‘yxatdan o‘tish</h2>

        {error && <div style={errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            name="name"
            placeholder="Ismingiz"
            value={form.name}
            onChange={handleChange}
            style={input}
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={input}
          />

          <input
            name="password"
            type="password"
            placeholder="Parol"
            value={form.password}
            onChange={handleChange}
            style={input}
          />

          <button style={button}>Ro‘yxatdan o‘tish</button>
        </form>
      </div>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#bebebe"
};

const card = {
  background: "#fff",
  padding: "40px",
  borderRadius: "12px",
  width: "350px",
  boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
};

const title = {
  textAlign: "center" as const,
  marginBottom: "20px"
};

const formStyle = {
  display: "flex",
  flexDirection: "column" as const,
  gap: "14px"
};

const input = {
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "15px"
};

const button = {
  background: "#667eea",
  color: "#fff",
  padding: "12px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
};

const errorBox = {
  background: "#ffe5e5",
  color: "#c0392b",
  padding: "10px",
  borderRadius: "6px",
  marginBottom: "10px",
  textAlign: "center" as const
};
