import { NavLink } from "react-router-dom";
import React from "react";
import { BookOpen, Calendar, List, ShoppingCart } from "lucide-react";

const linkBaseStyles =
  "flex items-center gap-2 py-1 px-2 border border-transparent hover:border-violet-800 hover:bg-white rounded-md";
const linkActiveStyles = "text-violet-900 bg-white shadow";

const Header = () => {
  return (
    <header className="bg-white">
      <div className="p-3 flex flex-col justify-between sm:flex-row">
        <h1 className="text-violet-900 text-xl text-center font-bold mb-2 py-2">Cardápio e Mercado para a semana</h1>
        <nav>
          <ul className="flex justify-between bg-neutral-50 p-1.25 mb-2 rounded-xl border border-neutral-300">
            <li>
              <NavLink to="/" className={({ isActive }) => `${linkBaseStyles} ${isActive ? linkActiveStyles : ""}`}>
                <Calendar className="size-4" /> Cardápio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/outros"
                className={({ isActive }) => `${linkBaseStyles} ${isActive ? linkActiveStyles : "text-neutral-700"}`}
              >
                <List className="size-4" /> Outros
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
      </div>
    </header>
  );
};

export default Header;
