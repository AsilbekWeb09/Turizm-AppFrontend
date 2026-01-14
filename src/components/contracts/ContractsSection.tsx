import { useState } from "react";
import contracts from "../../data/contracts";
import ContractCard from "./ContractCard";
import ContractModal from "./ContractModal";
import "./contracts.css";

const ContractsSection = () => {
  const [selected, setSelected] = useState<any>(null);

  return (
    <section className="contracts-section">
      <h2>🌍 Xalqaro Shartnomalarimiz</h2>
      <p className="subtitle">
        Biz quyidagi davlatlar bilan rasmiy hamkorlik shartnomalariga egamiz
      </p>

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
