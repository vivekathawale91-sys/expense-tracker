import { Bell, Search } from "lucide-react";
import "./Header.scss";
import { useContext, useState } from "react";
import { LoginContext } from "../../LoginContext/LoginContext";
import { useNavigate } from "react-router-dom";


function Header({ sendData }) {
    const [isClick, setIsClick] = useState('true')
    const { user } = useContext(LoginContext);
    const displayName = typeof user === "string"
    ? user
    :  user?.username || "";

    const navigate = useNavigate();

    const HandleClick = () => {
        setIsClick(!isClick)
        sendData(isClick)
    }

    return (
        <header className="dashboard-header">

            <div>
                <h2>Dashboard</h2>
                <p>Welcome back! {user.name}. Here's your financial overview.</p>
            </div>

            <div className="header-actions">
                <div className="search-box">
                    <Search size={18} />
                    <input placeholder="Search..." />
                </div>

                <Bell size={22} />

                <div className="profile" onClick={HandleClick}>
                    <img
                        src="https://i.pravatar.cc/100?img=12"
                        alt="User"
                    />
                    <span>{user.name}</span>
                </div>
            </div>

        </header>
    );
}

export default Header;