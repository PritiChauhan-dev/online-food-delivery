import { NavLink } from "react-router-dom";
import { FaPlusCircle } from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
    return (
        <div className="sidebar">
            <NavLink to="/add" className="link">
                <FaPlusCircle />
                <span>Add Food</span>
            </NavLink>
        </div>
    );
};

export default Sidebar;