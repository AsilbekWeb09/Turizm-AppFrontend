import PackageCard from "./PackageCard";
import packages from "../../data/packages";
import "./packages.css";
import { useState } from "react";
import PaymentModal from "../payment/PaymentModal";

const PackagesSection = () => {
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  return (
    <section className="packages-section">
      <h2>Paket Bo‘limi</h2>
      <p className="subtitle">
        Bizning maxsus paketlarimizdan foydalaning
      </p>

      <div className="packages-grid">
        {packages.map((item, index) => (
          <PackageCard
            key={index}
            item={item}
            onBuy={() => setSelectedPackage(item)}
          />
          
        ))}
      </div>
      {selectedPackage && (
        <PaymentModal
          item={selectedPackage}
          onClose={() => setSelectedPackage(null)}
        />
      )}
    </section>
  );
  
};

export default PackagesSection;
