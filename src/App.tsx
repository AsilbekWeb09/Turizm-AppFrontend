import Header from "./components/Header";
import {  Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./components/packages/auth/Register";
import Profile from "./components/packages/Profile";
import PackagesSection from "./components/packages/PackagesSection";
import ContractsSection from "./components/contracts/ContractsSection";
import LicensesSection from "./components/licenses/LicensesSection";
import Footer from "./components/Footer";
import VerifySms from "./components/VerifySms";



function App() {
  return (
    <>
      <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/paketlar" element= {<PackagesSection />}/>
      <Route path="/shartnomalar" element={<ContractsSection />} />
      <Route path="/litsenziyalar" element={<LicensesSection />} />
      <Route path="/verify-sms" element={<VerifySms />} />

    </Routes>
    <Footer />
    </>
  );
}

export default App;
