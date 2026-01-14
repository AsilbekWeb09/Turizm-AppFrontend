import "./contracts.css";

const ContractCard = ({ item, onOpen }: any) => {
  return (
    <div className="contract-card">
      <div
        className="contract-image"
        style={{ backgroundImage: `url(${item.image})` }}
      >
        <div className="contract-flag">{item.flag}</div>
      </div>

      <div className="contract-body">
        <h3>{item.country}</h3>
        <p>{item.description}</p>
        <button onClick={onOpen}>Batafsil</button>
      </div>
    </div>
  );
};

export default ContractCard;
