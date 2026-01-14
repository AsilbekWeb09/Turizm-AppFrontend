import { useLocation } from "react-router-dom";

export default function Profile() {
  const location = useLocation();
  const user = location.state;

  if (!user) {
    return <h2 style={{ textAlign: "center", marginTop: "80px" }}>Foydalanuvchi topilmadi</h2>;
  }

  return (
    <div style={page}>
      <div style={card}>
        <h2>Profil</h2>
        <p><b>Ism:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
      </div>
    </div>
  );
}

const page = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3f4f6"
};

const card = {
  background: "#fff",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
};
