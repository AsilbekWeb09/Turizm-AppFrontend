import { useState } from "react";
import axios from "axios";
import "./auth.css";

// axios global config (qo‘shildi)
axios.defaults.baseURL = "http://127.0.0.1:8000";
axios.defaults.headers.common["Accept"] = "application/json";


export default function RegisterPhone() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const sendSms = async () => {
    if (phone.length < 9) return alert("Telefonni to‘g‘ri kiriting");

    setLoading(true);
    try {
      const res = await axios.post("/api/send-sms", {
        phone,
      });

      localStorage.setItem("auth_phone", phone);

      alert("SMS yuborildi! Kod: " + (res.data.code ?? ""));

      window.location.href = "/verify-sms";
    } catch (e) {
      console.error(e);
      alert(
        "Xatolik: " +
          (e.response?.data?.message || "Server bilan bog‘lanib bo‘lmadi")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Ro‘yxatdan o‘tish</h2>
        <p>Telefon raqamingizni kiriting</p>

        <div className="input-group">
          <span>+998</span>
          <input
            placeholder="90 123 45 67"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, "")) // faqat raqam
            }
          />
        </div>

        <button onClick={sendSms} disabled={loading}>
          {loading ? "Yuborilmoqda..." : "SMS olish"}
        </button>

        <div className="auth-footer">
          <small>Davom etish orqali siz shartlarga rozilik bildirasiz</small>
        </div>
      </div>
    </div>
  );
}
