
import { useState, useContext } from "react";
import {
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Edit,
    Camera,
    CloudCog,
    Icon
} from "lucide-react";

import { LoginContext } from "../../LoginContext/LoginContext";
import "./Profile.scss";

function Profile() {


    const [isEditing, setIsEditing] = useState(false);

    const { user } = useContext(LoginContext)

    console.log("formData", user)
    const handleChange = (e) => {

    };

    const handleSave = () => {
        setIsEditing(false);
    };

    return (
        <div className="profile-page">

            <div className="profile-heading">
                <div>
                    <h2>My Profile</h2>
                    <p>Manage your personal information</p>
                </div>

                <button
                    className="edit-btn"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    <Edit size={17} />
                    {isEditing ? "Cancel" : "Edit Profile"}
                </button>
            </div>

            <div className="profile-card">

                <div className="profile-banner"></div>

                <div className="profile-user">

                    <div className="profile-image">
                        <img
                            src="https://i.pravatar.cc/150?img=12"
                            alt="Profile"
                        />
                        <span><Camera size={15} /></span>
                    </div>

                    <div className="profile-user-info">
                        <h3>{user.name}</h3>
                        <p>{user.name}</p>
                    </div>

                </div>

                <div className="profile-details">

                    <h3>Personal Information</h3>
                    {/* 
                            <div className="profile-grid">

                                {formData.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div className="profile-field" key={item.name}>
                                    <label>
                                        <Icon size={17} />
                                        {item.label}
                                    </label>

                                    {isEditing ? (
                                        <input
                                        name={item.name}
                                        onChange={handleChange}
                                        />
                                    ) : (
                                        <p>{item.name}</p>
                                    )}
                                    </div>
                                );
                                })}

                            </div> */}

                    <div className="profile-field">
                        <label>

                            Name:
                        </label>

                        {isEditing ? (
                            <input

                                onChange={handleChange}
                            />
                        ) : (
                            <p>Vivek</p>
                        )}


                        <label>

                            Email:
                        </label>

                        {isEditing ? (
                            <input

                                onChange={handleChange}
                            />
                        ) : (
                            <p>vivek@g.com</p>
                        )}


                        <label>

                            Number:
                        </label>

                        {isEditing ? (
                            <input

                                onChange={handleChange}
                            />
                        ) : (
                            <p>123456</p>
                        )}

                        <label>

                            Gender:
                        </label>

                        {isEditing ? (
                            <input

                                onChange={handleChange}
                            />
                        ) : (
                            <p>Male</p>
                        )}
                    </div>

                </div>


                {isEditing && (
                    <button className="save-btn" onClick={handleSave}>
                        Save Changes
                    </button>
                )}

            </div>

        </div>
    );
}

export default Profile;
