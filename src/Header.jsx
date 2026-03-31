import React from "react";
import "./Header.css";
import { supabase } from "./supabase";
import { Routes, Route, BrowserRouter, NavLink } from "react-router-dom";
import Users from "./Users.jsx";
import Posts from "./Posts";
import Tasks from "./Tasks";
import Groups from "./Groups";
import Dashboard from "./Dashboard";
import Chat from "./Chat.jsx";

const Header = () => {
  async function Logout() {
    await supabase.auth.signOut();
  }

  return (
    <BrowserRouter>
      <header className="header">
        <div className="header-container">
          {}
          <div className="logo">
            <div className="logo-icon">🎮</div>
            <div className="logo-text">
              <span className="logo-main">Speakly</span>
              <span className="logo-sub">social</span>
            </div>
          </div>
          <NavLink to={"/users"}>Пользователи</NavLink>
          <NavLink to={"/groups"}>Группы</NavLink>
          <NavLink to={"/tasks"}>Задания</NavLink>

          <div className="header-right">
            <button className="notification-btn">
              <span className="bell">🔔</span>
              <span className="badge">2</span>
            </button>
            <button onClick={Logout} className="create-post-btn">
              🔙Выйти
            </button>
          </div>
        </div>
      </header>
          {}
          <nav className="nav">
            <Routes>
             
              <Route path="/users" element={<Users />} icon="👥" text="Люди" />
              <Route
                path="/groups"
                element={<Groups />}
                icon="👾"
                text="Группы"
              />
              <Route
                path="/tasks"
                element={<Tasks />}
                icon="🎯"
                text="Задания"
                badge="3"
              />
              <Route path="/chat/:userId" element={<Chat />}></Route>
              {}
            </Routes>
          </nav>

    </BrowserRouter>
  );
};


const NavItem = ({ icon, text, active = false, badge }) => {
  return (
    <button className={`nav-item ${active ? "active" : ""}`}>
      <span className="nav-icon">{icon}</span>
      <span className="nav-text">{text}</span>
      {badge && <span className="nav-badge">{badge}</span>}
    </button>
  );
};

export default Header;
