import "./payment.css";
import { useState } from "react";
import jsPDF from "jspdf";

const API = "http://127.0.0.1:8001/api/pay";

const countries = [
  { code: "+998", label: "🇺🇿 Uzbekistan" },
  { code: "+7", label: "🇷🇺 Russia" },
  { code: "+90", label: "🇹🇷 Turkey" },
  { code: "+1", label: "🇺🇸 USA" },
  { code: "+44", label: "🇬🇧 UK" },
  { code: "+49", label: "🇩🇪 Germany" },
  { code: "+33", label: "🇫🇷 France" },
  { code: "+971", label: "🇦🇪 UAE" },
  { code: "+82", label: "🇰🇷 Korea" },
];

const PaymentModal = ({ onClose, item }: any) => {
  const [method, setMethod] = useState<"card" | "apple" | "google" | "qr">("card");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const [countryCode, setCountryCode] = useState("+998");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const [flip, setFlip] = useState(false);

  // ===== FORMAT =====
  const formatCard = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (v: string) => {
    let d = v.replace(/\D/g, "").slice(0, 4);
    if (d.length >= 3) return d.slice(0, 2) + "/" + d.slice(2);
    return d;
  };

  const formatPhone = (v: string) => {
    let d = v.replace(/\D/g, "").slice(0, 9);
    let p = [];
    if (d.length > 0) p.push(d.slice(0, 2));
    if (d.length > 2) p.push(d.slice(2, 5));
    if (d.length > 5) p.push(d.slice(5, 7));
    if (d.length > 7) p.push(d.slice(7, 9));
    return p.join(" ");
  };

  // ===== CARD TYPE =====
  const detectCardType = () => {
    const raw = cardNumber.replace(/\s/g, "");
    if (raw.startsWith("4")) return "Visa";
    if (raw.startsWith("5")) return "MasterCard";
    if (raw.startsWith("9860")) return "Humo";
    if (raw.startsWith("8600")) return "Uzcard";
    return "Card";
  };

  // ===== PDF =====
  const generatePDF = () => {
    const doc = new jsPDF();
    doc.text("Turizm Travel - To‘lov Cheki", 20, 20);
    doc.text(`Paket: ${item?.title}`, 20, 40);
    doc.text(`Summa: ${item?.price}`, 20, 50);
    doc.text(`To‘lov turi: ${method}`, 20, 60);
    doc.text(`Sana: ${new Date().toLocaleString()}`, 20, 80);
    doc.save("chek.pdf");
  };

  // ===== REAL PAY =====
  const realPay = async () => {
    try {
      setLoading(true);

      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          package_name: item.title,
          amount: item.price,
          method: method,
          card_type: detectCardType(),
          phone: countryCode + " " + phone,
        }),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        generatePDF();
        alert("✅ To‘lov muvaffaqiyatli!");
        onClose();
      } else {
        alert("❌ Xatolik: " + data.message);
      }
    } catch (e) {
      setLoading(false);
      alert("❌ Server bilan aloqa yo‘q");
    }
  };

  // ===== STEP FLOW =====
  const handleNext = () => {
    if (step === 1) {
      if (cardNumber.length < 19 || cvv.length !== 3 || expiry.length !== 5) {
        alert("❗ Karta ma’lumotlari noto‘g‘ri");
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (phone.replace(/\D/g, "").length !== 9) {
        alert("❗ Telefon raqam noto‘g‘ri");
        return;
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      if (otp.length !== 6) {
        alert("❗ SMS kod noto‘g‘ri");
        return;
      }
      realPay();
    }
  };

  return (
    <div className="payment-overlay">
      <div className="payment-modal pro">
        <button className="close-btn" onClick={onClose}>✖</button>

        <h2>💳 To‘lov</h2>
        <p>{item?.title}</p>

        {/* METHOD */}
        <div className="pay-methods">
          <button onClick={() => setMethod("card")}>💳 Card</button>
          <button onClick={() => setMethod("apple")}>🍎 Apple</button>
          <button onClick={() => setMethod("google")}>🅖 Google</button>
          <button onClick={() => setMethod("qr")}>📷 QR</button>
        </div>

        {loading && <div className="bank-loading">🏦 Bank bilan bog‘lanmoqda...</div>}

        {!loading && method !== "card" && (
          <button className="pay-btn" onClick={realPay}>
            ✅ To‘lovni amalga oshirish
          </button>
        )}

        {!loading && method === "card" && (
          <>
            {/* 3D CARD */}
            <div className={`card-3d ${flip ? "flip" : ""}`}>
              <div className="card-front">
                <div className="card-type">{detectCardType()}</div>
                <div className="card-number">{cardNumber || "#### #### #### ####"}</div>
                <div className="card-exp">EXP: {expiry || "MM/YY"}</div>
              </div>
              <div className="card-back">
                <div className="cvv-box">{cvv || "***"}</div>
              </div>
            </div>

            {step === 1 && (
              <>
                <input placeholder="Karta raqam" value={cardNumber} onChange={e => setCardNumber(formatCard(e.target.value))} />
                <div className="row">
                  <input placeholder="MM/YY" value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} />
                  <input placeholder="CVV" value={cvv} maxLength={3}
                    onFocus={() => setFlip(true)}
                    onBlur={() => setFlip(false)}
                    onChange={e => setCvv(e.target.value.replace(/\D/g, ""))}
                  />
                </div>
                <button className="pay-btn" onClick={handleNext}>➡ Davom etish</button>
              </>
            )}

            {step === 2 && (
              <>
                <select value={countryCode} onChange={e => setCountryCode(e.target.value)}>
                  {countries.map(c => (
                    <option key={c.code} value={c.code}>{c.label} ({c.code})</option>
                  ))}
                </select>

                <input placeholder="90 123 45 67" value={phone} onChange={e => setPhone(formatPhone(e.target.value))} />
                <button className="pay-btn" onClick={handleNext}>📩 SMS olish</button>
              </>
            )}

            {step === 3 && (
              <>
                <input placeholder="123456" maxLength={6} value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ""))} />
                <button className="pay-btn" onClick={handleNext}>✅ To‘lovni tasdiqlash</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
