import { NavLink } from "react-router-dom";
import { Calendar, CalendarSearch, List, ShoppingCart } from "lucide-react";

const linkBaseStyles =
  "flex items-center gap-2 py-1 px-2 border border-transparent hover:border-custom-green-900 hover:bg-white rounded-md";
const linkActiveStyles = "bg-custom-green-900 text-custom-green-100 hover:text-custom-green-900 shadow";

const Header = () => {
  return (
    <header className="bg-white border-b border-neutral-200">
      <div className="customContainer p-3 flex flex-col justify-between sm:flex-row">
        <h1 className="text-custom-green-900 text-xl text-center font-bold mb-2 py-2 flex gap-2 items-center">
          <CalendarSearch className="size-6" /> Cardápio e Mercado para a semana
        </h1>
        <nav>
          <ul className="bg-custom-green-100 flex justify-between sm:gap-2 p-1.25 mb-2 rounded-xl border border-neutral-200">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => `${linkBaseStyles} ${isActive ? linkActiveStyles : "text-neutral-700"}`}
              >
                <Calendar className="size-4" /> Cardápio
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
            <li>
              <NavLink
                to="/outros"
                className={({ isActive }) => `${linkBaseStyles} ${isActive ? linkActiveStyles : "text-neutral-700"}`}
              >
                <List className="size-4" /> Outros
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
