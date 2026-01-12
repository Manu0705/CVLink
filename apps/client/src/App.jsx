import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import ResumeBuilder from "./pages/ResumeBuilder.jsx";
import AISuggestions from "./pages/AISuggestions.jsx";
import Download from "./pages/Download.jsx";
import Layout from "./components/Layout";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/ai-suggestions" element={<AISuggestions />} />
          <Route path="/download" element={<Download />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
