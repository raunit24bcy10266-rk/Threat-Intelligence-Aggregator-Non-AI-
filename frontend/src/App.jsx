import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import IOCSearch from "./pages/IOCSearch";
import ThreatFeeds from "./pages/ThreatFeeds";
import Correlation from "./pages/Correlation";
import Blocklists from "./pages/Blocklists";
import Reports from "./pages/Reports";

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/ioc-search" element={<IOCSearch />} />
        <Route path="/feeds" element={<ThreatFeeds />} />
        <Route path="/correlation" element={<Correlation />} />
        <Route path="/blocklists" element={<Blocklists />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </MainLayout>
  );
}

export default App;