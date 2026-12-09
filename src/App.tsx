import React from "react";
import { UserProvider } from "./context/recipesContext";
import Testes from "./Testes";

const App = () => {
  return (
    <UserProvider>
      <Testes />
    </UserProvider>
  );
};

export default App;
