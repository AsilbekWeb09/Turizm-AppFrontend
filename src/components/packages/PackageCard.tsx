import "./packages.css";
import useTranslations from "../../useTranslations";

const PackageCard = ({ item, onBuy }) => {
  const lang = localStorage.getItem("lang") || "uz";
  const t = useTranslations(lang);

  return (
    <div className="package-card">

      <div className="package-image">
        <img src={item.image} alt={item.title} />
        <span className="badge">{item.country}</span>
        <span className="rating">⭐ {item.rating}</span>
      </div>

      <div className="package-body">
        <span className="location">📍 {item.location}</span>

        <h3>{t(item.titleKey || item.title)}</h3>
        <p className="desc">{t(item.descKey || item.desc)}</p>

        <div className="meta">
          <span>⏱ {item.days} {t("days")}</span>
          <span>👥 {item.people}  {t("people")}</span>
        </div>

        <div className="footer">
          <span className="price">{item.price}</span>
          <button className="btn" onClick={onBuy}>
            {t("buy")}
          </button>
        </div>
      </div>

    </div>
  );
};

export default PackageCard;
