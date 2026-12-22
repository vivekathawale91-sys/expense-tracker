import {
  Wallet,
  TrendingUp,
  TrendingDown
} from "lucide-react";

import "./SummaryCards.scss";

const cards = [
  {
    title: "Total Balance",
    amount: "₹85,450",
    icon: Wallet,
    color: "purple"
  },
  {
    title: "Total Income",
    amount: "₹65,000",
    icon: TrendingUp,
    color: "green"
  },
  {
    title: "Total Expenses",
    amount: "₹28,500",
    icon: TrendingDown,
    color: "red"
  }
];

function SummaryCards() {
  return (
    <div className="summary-cards">

      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div className="summary-card" key={index}>

            <div className={`card-icon ${card.color}`}>
              <Icon size={24} />
            </div>

            <p>{card.title}</p>

            <h3>{card.amount}</h3>

            <small>Compared to last month</small>

          </div>
        );
      })}

    </div>
  );
}

export default SummaryCards;