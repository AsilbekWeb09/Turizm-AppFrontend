import "./contracts.css";
import useTranslations from "../../useTranslations";
import { useLang } from "../../context/LangContext";

const ContractCard = ({ item, onOpen }: any) => {
  const { lang } = useLang();
  const t = useTranslations(lang);   // ✅ SHU MUHIM

  return (
    <div className="contract-card">
      <div
        className="contract-image"
        style={{ backgroundImage: `url(${item.image})` }}
      >
        <div className="contract-flag">{item.flag}</div>
      </div>

      <div className="contract-body">
        <h3>{t(item.countryKey)}</h3>
        <p>{t(item.descKey)}</p>
        <button onClick={onOpen}>{t("details")}</button>
      </div>
    </div>
  );
};

export default ContractCard;
