import { useState } from "react";
import axios from "axios";

export default function VerifySms() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    const user_id = localStorage.getItem("verify_user_id");

    if (!user_id) {
      alert("User topilmadi. Qayta ro'yxatdan o'ting.");
      window.location.href = "/register";
      return;
    }

    try {
      setLoading(true);

     axios.post("http://127.0.0.1:8000/api/verify-sms", {
  phone: localStorage.getItem("auth_phone"),
  code
});


      alert("Tasdiqlandi!");

      // Userni saqlaymiz
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Profilga o'tkazamiz
      window.location.href = "/profile";
    } catch (err) {
      alert("Kod xato yoki server xatosi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <form onSubmit={handleVerify} style={styles.card}>
        <h2>SMS kodni kiriting</h2>

        <input
          placeholder="6 xonali kod"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button disabled={loading}>
          {loading ? "Tekshirilmoqda..." : "Tasdiqlash"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 300,
    padding: 20,
    borderRadius: 10,
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    background: "#fff",
  },
};
    