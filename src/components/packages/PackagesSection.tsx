import PackageCard from "./PackageCard";
import packages from "../../data/packages";
import "./packages.css";

const PackagesSection = () => {
  return (
    <section className="packages-section">
      <h2>Paket Bo‘limi</h2>
      <p className="subtitle">
        Bizning maxsus paketlarimizdan foydalaning
      </p>

      <div className="packages-grid">
        {packages.map((item, index) => (
          <PackageCard key={index} item={item} />
        ))}
      </div>

      <button className="view-all">Barcha sayohatlarni ko‘ring</button>
    </section>
  );
};

export default PackagesSection;
