import "./footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-brand">
          <h2>Turizm</h2>
          <p>
            Biz sizga dunyoning eng yaxshi joylariga ishonchli va qulay
            sayohatlarni taklif qilamiz.
          </p>
        </div>

        {/* CENTER */}
        <div className="footer-links">
          <h4>Bo‘limlar</h4>
          <ul>
            <li><a href="/">Bosh sahifa</a></li>
            <li><a href="/paketlar">Paketlar</a></li>
            <li><a href="/shartnomalar">Shartnomalar</a></li>
            <li><a href="/litsenziyalar">Litsenziyalar</a></li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-contact">
          <h4>Bog‘lanish</h4>
          <p>📍 Termiz, O‘zbekiston</p>
          <p>📞 +998 (93) 967-60-08</p>
          <p>✉️ info@email.com</p>

          <div className="footer-socials">
            <a href="#">Telegram</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Turizm Travel. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
};

export default Footer;
