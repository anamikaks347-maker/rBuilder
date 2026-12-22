import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ResumeSteps from "./pages/ResumeSteps";
import UserForm from "./pages/UserForm";

import { Routes, Route } from "react-router-dom";
import ViewResume from "./pages/ViewResume";
import Preview from "./components/Preview";
import Downloads from "./pages/Downloads";
import Pnf from "./pages/Pnf"

function App() {
  return (
    <>
      <Header />

    <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/steps" element={<ResumeSteps />} />
  <Route path="/form" element={<UserForm />} />
  <Route path="/view/:rid" element={<ViewResume />} />
  <Route path="/history" element={<Downloads />} />
  <Route path="*" element={<Pnf />} />
</Routes>

      <Footer />
    </>
  );
}

export default App;