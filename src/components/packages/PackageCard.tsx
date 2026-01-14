import "./packages.css";
import { useState } from "react";
import PaymentModal from "../payment/PaymentModal";

const PackageCard = ({ item,onBuy }: any) => {
  const [openPay, setOpenPay] = useState(false);
  return (
    <div className="package-card">
      <div className="package-image">
        <img src={item.image} alt={item.title} />

        <span className="badge">{item.country}</span>
        <span className="rating">
          <span className="star">★</span> {item.rating}
        </span>
      </div>

      <div className="package-body">
        <span className="location">📍 {item.location}</span>

        <h3>{item.title}</h3>

        <p className="desc">{item.desc}</p>

        <div className="meta">
          <span>⏱ {item.days}</span>
          <span>👥 {item.people}</span>
        </div>  

        <div className="footer">
          {item.price && <span className="price">{item.price}</span>}
            <button className="btn" onClick={onBuy}>
            Sotib olish
          </button>

        {openPay && <PaymentModal onClose={() => setOpenPay(false)} />}        </div>
      </div>
    </div>
  );
};

export default PackageCard;
