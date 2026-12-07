import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";

import Dashboard from "./pages/Dashboard/Dashboard";
import Add from "./pages/Add/Add";
import List from "./pages/List/List";
import Orders from "./pages/Orders/Orders";
import Login from "./pages/Login/Login";
import Edit from "./pages/Edit/Edit";
import Users from "./pages/Users/Users";
import Coupon from "./pages/Coupon/Coupon";

// NEW
import Notifications from "./components/Notifications/Notifications";

import "./App.css";

function App() {

  const adminToken = localStorage.getItem("adminToken");

  if (!adminToken) {
    return <Login />;
  }

  return (
    <>
      <Navbar />

      <div className="app">

        <Sidebar />

        <div className="content">

          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/add"
              element={<Add />}
            />

            <Route
              path="/list"
              element={<List />}
            />

            <Route
              path="/orders"
              element={<Orders />}
            />

            <Route
              path="/users"
              element={<Users />}
            />

            <Route
              path="/edit/:id"
              element={<Edit />}
            />

            <Route
              path="/coupon"
              element={<Coupon />}
            />

            {/* NEW */}
            <Route
              path="/notifications"
              element={<Notifications />}
            />

          </Routes>

        </div>

      </div>

    </>
  );
}

export default App;