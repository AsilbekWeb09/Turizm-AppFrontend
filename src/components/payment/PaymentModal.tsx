import "./payment.css";
import { useEffect, useState } from "react";
import useTranslations from "../../useTranslations";

type Step = "input" | "phone" | "sms" | "loading" | "success";

const PaymentModal = ({ onClose, item }: any) => {
  const t = useTranslations();

  const [method, setMethod] = useState<"card" | "qr">("card");
  const [step, setStep] = useState<Step>("input");

  const [cardNumber, setCardNumber] = useState("");
  const [cardType, setCardType] = useState<string | null>(null);

  const [phone, setPhone] = useState("");
  const [sms, setSms] = useState("");

  const [seconds, setSeconds] = useState(50);
  const [qrSeed, setQrSeed] = useState(Date.now());

  // ===============================
  // FORMAT
  // ===============================
  const formatCard = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatPhone = (v: string) =>
    v.replace(/\D/g, "").slice(0, 9);

  // ===============================
  // CARD TYPE DETECT
  // ===============================
  const detectCardType = (value: string) => {
    const raw = value.replace(/\s/g, "");
    if (raw.startsWith("8600")) return "Uzcard";
    if (raw.startsWith("9860")) return "Humo";
    if (raw.startsWith("4")) return "Visa";
    if (raw.startsWith("5")) return "MasterCard";
    return null;
  };

  useEffect(() => {
    setCardType(detectCardType(cardNumber));
  }, [cardNumber]);

  // ===============================
  // QR TIMER
  // ===============================
  useEffect(() => {
    if (method !== "qr" || step !== "input") return;

    setSeconds(50);

    const interval = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setQrSeed(Date.now());
          return 50;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [method, step]);

  const qrValue = `PAY:${item?.title}:${item?.price}:${qrSeed}`;

  // ===============================
  // FLOW
  // ===============================
  const startPay = () => {
    if (method === "card") {
      if (cardNumber.replace(/\s/g, "").length < 16) {
        alert("Karta raqami noto‘g‘ri");
        return;
      }
    }
    setStep("phone");
  };

  const sendSms = () => {
    if (phone.length !== 9) {
      alert("Telefon raqam noto‘g‘ri");
      return;
    }
    setStep("sms");
  };

  const confirmSms = () => {
    if (sms.length !== 6) {
      alert("SMS kod noto‘g‘ri");
      return;
    }

    setStep("loading");

    setTimeout(() => {
      setStep("success");
    }, 2500);
  };

  return (
    <div className="payment-overlay">
      <div className="payment-modal animate">

        {/* HEADER */}
        <div className="payment-header">
          <div className="payment-title">💳 {t("payment")}</div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="payment-package">{item?.title}</div>

        {/* METHOD */}
        {step === "input" && (
          <div className="pay-methods">
            <button
              className={method === "card" ? "active" : ""}
              onClick={() => setMethod("card")}
            >
              💳 Karta orqali
            </button>
            <button
              className={method === "qr" ? "active" : ""}
              onClick={() => setMethod("qr")}
            >
              📷 QR orqali
            </button>
          </div>
        )}

        {/* ================= STEP: INPUT ================= */}
        {step === "input" && method === "card" && (
          <>
            <input
              className="pay-input"
              placeholder={t("cardNumber")}
              value={cardNumber}
              onChange={(e) => setCardNumber(formatCard(e.target.value))}
            />

            {cardType && (
              <div className="card-type-box">
                💳 <b>{cardType}</b>
              </div>
            )}

            <button className="pay-btn" onClick={startPay}>
              {t("continue")}
            </button>
          </>
        )}

        {step === "input" && method === "qr" && (
          <div className="qr-box">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(qrValue)}`}
            />
            <div className="qr-timer">
              ⏳ {seconds} soniya
            </div>

            <button className="pay-btn" onClick={startPay}>
              Telefon orqali tasdiqlash
            </button>
          </div>
        )}

        {/* ================= STEP: PHONE ================= */}
        {step === "phone" && (
          <>
            <input
              className="pay-input"
              placeholder={t("phone")}
              value={phone}
              onChange={(e) => setPhone(formatPhone(e.target.value))}
            />
            <button className="pay-btn" onClick={sendSms}>
              {t("getSms")}
            </button>
          </>
        )}

        {/* ================= STEP: SMS ================= */}
        {step === "sms" && (
          <>
            <input
              className="pay-input"
              placeholder="123456"
              value={sms}
              onChange={(e) => setSms(e.target.value.replace(/\D/g, "").slice(0, 6))}
            />
            <button className="pay-btn" onClick={confirmSms}>
              {t("confirmPay")}
            </button>
          </>
        )}

        {/* ================= STEP: LOADING ================= */}
        {step === "loading" && (
          <div className="loading-box">
            ⏳ To‘lov amalga oshirilmoqda...
          </div>
        )}

        {/* ================= STEP: SUCCESS ================= */}
        {step === "success" && (
          <div className="success-box">
            ✅ To‘lov muvaffaqiyatli!
            <button className="pay-btn" onClick={onClose}>Yopish</button>
          </div>
        )}

      </div>
    </div>
  );
};

export default PaymentModal;
