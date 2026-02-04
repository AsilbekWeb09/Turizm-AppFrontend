import { useState } from "react";
import axios from "axios";

export default function CompleteProfile() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");

  const saveProfile = async () => {
    const phone = localStorage.getItem("auth_phone");

    await axios.post("http://127.0.0.1:8000/api/complete-profile", {
      phone,
      name,
      surname,
    });

    window.location.href = "/profile";
  };

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <h2>Profilni to‘ldiring</h2>

        <input placeholder="Ism" onChange={e => setName(e.target.value)} />
        <input placeholder="Familiya" onChange={e => setSurname(e.target.value)} />

        <button onClick={saveProfile}>Saqlash</button>
      </div>
    </div>
  );
}

const styles = {
  bg: { minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" },
  card: { width: 350, padding: 30, borderRadius: 12, background: "#fff" }
};
