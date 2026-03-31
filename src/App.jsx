// Соц сеть с системой прокачки. уровни и за уровни
// Убрать как на мобилке фон
// Андрей Илья Ярослав почистить память
import React from "react";
import "./Header.css";
import Header from "./Header";
import { supabase } from "./supabase";
import { Routes, Route, Link, BrowserRouter } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import Login from "./Login"
import Posts from "./Posts";
import Tasks from "./Tasks";
import Groups from "./Groups";
import Dashboard from "./Dashboard";
import Chat from "./Chat";

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Проверяем текущую сессию
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // Слушаем изменения аутентификации
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div>
      {/* если не вошли в ЛК */}
      {!session ? (
        <Login />
      ) : (
        <Header />
        
        //<Dashboard key={session.user.id} session={session} />
      )}
    </div>
  );
}

export default App;
