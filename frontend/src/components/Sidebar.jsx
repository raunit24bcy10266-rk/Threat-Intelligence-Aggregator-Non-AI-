import {
  LayoutDashboard,
  Search,
  Database,
  Shield,
  Ban,
  FileText,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 text-white h-screen p-5">
      <h1 className="text-2xl font-bold text-cyan-400 mb-10">
        TI Aggregator
      </h1>

      <ul className="space-y-6">
        <li>
          <Link
            to="/"
            className="flex items-center gap-3 hover:text-cyan-400"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/ioc-search"
            className="flex items-center gap-3 hover:text-cyan-400"
          >
            <Search size={20} />
            IOC Search
          </Link>
        </li>

        <li>
          <Link
            to="/feeds"
            className="flex items-center gap-3 hover:text-cyan-400"
          >
            <Database size={20} />
            Threat Feeds
          </Link>
        </li>

        <li>
          <Link
            to="/correlation"
            className="flex items-center gap-3 hover:text-cyan-400"
          >
            <Shield size={20} />
            Correlation
          </Link>
        </li>

        <li>
          <Link
            to="/blocklists"
            className="flex items-center gap-3 hover:text-cyan-400"
          >
            <Ban size={20} />
            Blocklists
          </Link>
        </li>

        <li>
          <Link
            to="/reports"
            className="flex items-center gap-3 hover:text-cyan-400"
          >
            <FileText size={20} />
            Reports
          </Link>
        </li>
      </ul>
    </div>
  );
}