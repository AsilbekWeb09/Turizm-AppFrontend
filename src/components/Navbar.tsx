const Navbar = () => {
  return (
    <nav style={styles.wrapper}>
      <div style={styles.nav}>
        <h2 style={styles.logo}>Turizm</h2>

        <ul style={styles.menu}>
          <li>Home</li>
          <li>Trips</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </div>
    </nav>
  );
};

const styles = {
  wrapper: {
    backgroundColor: "#0d1b2a",
  },
  nav: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    color: "white",
  },
  logo: {
    margin: 0,
  },
  menu: {
    display: "flex",
    gap: "24px",
    listStyle: "none",
    margin: 0,
    padding: 0,
    cursor: "pointer",
  },
};

export default Navbar;
