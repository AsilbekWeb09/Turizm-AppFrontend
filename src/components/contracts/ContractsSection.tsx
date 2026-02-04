import { useState } from "react";
import contracts from "../../data/contracts";
import ContractCard from "./ContractCard";
import ContractModal from "./ContractModal";
import "./contracts.css";
import useTranslations from "../../useTranslations";

const ContractsSection = () => {
  const [selected, setSelected] = useState(null);
  const t = useTranslations();

  return (
    <section className="contracts-section">

      <div className="contracts-grid">
        {contracts.map((item) => (
          <ContractCard
            key={item.id}
            item={item}
            onOpen={() => setSelected(item)}
          />
        ))}
      </div>

      <ContractModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default ContractsSection;
