import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  ChartPie,
  Settings,
  LogOut
} from "lucide-react";

import "./Sidebar.scss";
import { useNavigate } from "react-router-dom";

function Sidebar() {
    const navigate = useNavigate();
  return (
    <aside className="sidebar">

      <h2 className="logo">Expense<span>Pro.</span></h2>

      <nav>
        <a className="active">
          <LayoutDashboard size={20} />
          Dashboard
        </a>

        <a>
          <Wallet size={20} />
          My Wallet
        </a>

        <a>
          <ArrowLeftRight size={20} />
          Transactions
        </a>

        <a>
          <ChartPie size={20} />
          Analytics
        </a>

        <a>
          <Settings size={20} />
          Settings
        </a>
      </nav>

      <div className="logout" onClick={()=>(navigate("/"))}>
        <LogOut size={20} />
        Logout
      </div>

    </aside>
  );
}

export default Sidebar;