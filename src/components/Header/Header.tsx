import { NavLink } from "react-router-dom";
import React from "react";
import { BookOpen, Calendar, ShoppingCart } from "lucide-react";

const linkBaseStyles =
  "flex items-center gap-2 py-1 px-2 border border-transparent hover:border-emerald-800 hover:bg-white rounded-md";
const linkActiveStyles = "text-emerald-900 bg-white shadow";

const Header = () => {
  return (
    <header className="p-3">
      <h1 className="text-emerald-900 text-xl text-center font-bold mb-2">Cardápio e Mercado para a semana</h1>
      <nav>
        <ul className="flex justify-between bg-neutral-100 p-1.25 rounded-xl border border-neutral-300">
          <li>
            <NavLink to="/" className={({ isActive }) => `${linkBaseStyles} ${isActive ? linkActiveStyles : ""}`}>
              <Calendar className="size-4" /> Cardápio
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/receita"
              className={({ isActive }) => `${linkBaseStyles} ${isActive ? linkActiveStyles : "text-neutral-700"}`}
            >
              <BookOpen className="size-4" /> Receita
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/compras"
              className={({ isActive }) => `${linkBaseStyles} ${isActive ? linkActiveStyles : "text-neutral-700"}`}
            >
              <ShoppingCart className="size-4" />
              Compras
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
