import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { UserProvider } from "./context/recipesContext";

import Testes from "./Testes";
import Header from "./components/Header/Header";
import Menu from "./pages/Menu/Menu";
import Others from "./pages/OthersGroceries/OthersGroceries";
import GroceryShopping from "./pages/GroceryShopping/GroceryShopping";

const App = () => {
  return (
    <UserProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/outros" element={<Others />} />
          <Route path="/compras" element={<GroceryShopping />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
};

export default App;
