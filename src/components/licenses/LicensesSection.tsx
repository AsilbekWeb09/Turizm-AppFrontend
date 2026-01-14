import licenses from "../../data/licenses";
import "./licenses.css";

const LicensesSection = () => {
  const item = licenses[0];

  const handleDownload = (imageUrl: string) => {
  const link = document.createElement("a");
  link.href = imageUrl;
  link.download = "litsenziya.jpg";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const handlePrint = (imageUrl: string) => {
  const win = window.open("");
  if (!win) return;

  win.document.write(`
    <html>
      <head>
        <title>Litsenziya</title>
        <style>
          body { margin: 0; display: flex; justify-content: center; align-items: center; }
          img { max-width: 100%; }
        </style>
      </head>
      <body>
        <img src="${imageUrl}" onload="window.print(); window.close();" />
      </body>
    </html>
  `);
  win.document.close();
};


  return (
    <section className="license-page">
      <div className="license-container">
        <div className="license-header">
          <h1>Kompaniya litsenziyasi</h1>
          <p>
            Kompaniyamiz rasmiy davlat litsenziyasi asosida faoliyat yuritadi.
          </p>
        </div>

        <div className="license-layout">
          <div className="license-preview">
            <img src={item.image} alt="Litsenziya hujjati" />
          </div>

          <div className="license-details">
            <h2>{item.company}</h2>

            <ul>
              <li><span>Tashkil topgan sana</span><b>{item.founded}</b></li>
              <li><span>Asoschisi</span><b>{item.founder}</b></li>
              <li><span>Tashkil etilish sababi</span><b>{item.reason}</b></li>
              <li><span>Litsenziya raqami</span><b>{item.licenseNumber}</b></li>
              <li><span>Berilgan sana</span><b>{item.issuedDate}</b></li>
              <li><span>Amal qilish muddati</span><b>{item.validUntil}</b></li>
            </ul>

            <p className="license-desc">{item.description}</p>
            <div className="license-actions">
              <button onClick={() => handleDownload(item.image)}>
                📄 Yuklab olish
              </button>

              <button className="outline" onClick={() => handlePrint(item.image)}>
                🖨 Chop etish
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default LicensesSection;
