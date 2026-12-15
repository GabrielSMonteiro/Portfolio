import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplitLanding from "./components/SplitLanding";
import PersonalScreen from "./components/PersonalScreen";
import ProfessionalScreen from "./components/ProfessionalScreen";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplitLanding />} />
        <Route path="/pessoal" element={<PersonalScreen />} />
        <Route path="/profissional" element={<ProfessionalScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
