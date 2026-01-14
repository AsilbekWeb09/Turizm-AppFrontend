import "./contracts.css";

const ContractModal = ({ item, onClose }: any) => {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>{item.flag} {item.country}</h2>

        <p><b>🤝 Hamkor:</b> {item.partner}</p>
        <p><b>📅 Shartnoma sanasi:</b> {item.date}</p>
        <p><b>🎯 Maqsad:</b> {item.purpose}</p>

        <p style={{ marginTop: "10px" }}>{item.details}</p>

        <button className="close-btn" onClick={onClose}>Yopish</button>
      </div>
    </div>
  );
};

export default ContractModal;
