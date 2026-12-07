import { NavLink } from "react-router-dom";
import {
    FaTachometerAlt,
    FaPlusCircle,
    FaListUl,
    FaShoppingBag,
    FaUsers,
    FaTags,
    FaBell,
} from "react-icons/fa";

import "./Sidebar.css";

const Sidebar = () => {

    return (

        <div className="sidebar">

            <NavLink
                to="/dashboard"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                <FaTachometerAlt />
                <span>Dashboard</span>
            </NavLink>

            <NavLink
                to="/add"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                <FaPlusCircle />
                <span>Add Food</span>
            </NavLink>

            <NavLink
                to="/list"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                <FaListUl />
                <span>Food List</span>
            </NavLink>

            <NavLink
                to="/orders"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                <FaShoppingBag />
                <span>Orders</span>
            </NavLink>

            <NavLink
                to="/users"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                <FaUsers />
                <span>Users</span>
            </NavLink>

            <NavLink
                to="/coupon"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                <FaTags />
                <span>Coupons</span>
            </NavLink>

            {/* NEW */}
            <NavLink
                to="/notifications"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                <FaBell />
                <span>Notifications</span>
            </NavLink>

        </div>

    );

};

export default Sidebar;