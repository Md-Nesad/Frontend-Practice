import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MainLayout from "./layout/MainLayout";
import Login from "./pages/Login";
import LoginLayout from "./layout/LoginLayout";
import DynamicPages from "./pages/DynamicPages";

export default function App() {
  return (
    <div>
      {/* basic navigation */}

      {/* basic route setup */}
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dynamic/:pageId" element={<DynamicPages />} />
        </Route>

        <Route element={<LoginLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </div>
  );
}
