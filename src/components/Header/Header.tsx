import { Link } from "react-router-dom";
import React from "react";
import { BookOpen, Calendar, ShoppingCart } from "lucide-react";

const Header = () => {
  return (
    <header>
      <h1>Cardápio e Mercado para a semana</h1>
      <nav>
        <ul>
          <li>
            <Link to="/">
              <Calendar /> Cardápio
            </Link>
          </li>
          <li>
            <Link to="/receita">
              <BookOpen /> Receita
            </Link>
          </li>
          <li>
            <Link to="/compras">
              <ShoppingCart />
              Compras
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
