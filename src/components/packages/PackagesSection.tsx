import PackageCard from "./PackageCard";
import packages from "../../data/packages";
import "./packages.css";
import { useState } from "react";
import PaymentModal from "../payment/PaymentModal";
import useTranslations from "../../useTranslations";
import { useLang } from "../../context/LangContext";

const PackagesSection = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  const { lang } = useLang();
  const t = useTranslations(lang);

  return (
    <section className="packages-section">
      <h2>{t("packagesTitle")}</h2>
      <p className="subtitle">{t("packagesSub")}</p>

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
