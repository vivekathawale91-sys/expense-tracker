import Sidebar from "../Components/Sidebar/Sidebar";
import Header from "../Components/Header/Header";
import SummaryCards from "../Components/SummaryCards/SummaryCards";
import ExpenseChart from "../Components/ExpenseCharts/ExpenseChart";

import "./Dashboard.scss";
import Profile from "../Components/Profile/Profile";
import { useState } from "react";
import { CloudCog } from "lucide-react";

function Dashboard() {
  const [isClick, setIsClick] = useState('')

  const getDataFromChild = (data) => {
    setIsClick(data)
  }

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="dashboard-content">

        <Header sendData={getDataFromChild} />

        {
          !isClick ? (
            <>
              <SummaryCards />

              <ExpenseChart />
            </>
          )
            : (
              <Profile />
            )

        }

      </main>

    </div>
  );
}

export default Dashboard;