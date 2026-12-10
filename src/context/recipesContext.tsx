import React, { type PropsWithChildren } from "react";

type IRecipesContext = {
  cardapio: Record<string, string>;
  setCardapio: React.Dispatch<React.SetStateAction<Record<string, string>>>;
};

const RecipesContext = React.createContext<IRecipesContext | null>(null);

export const useRecipesContext = () => {
  const user = React.useContext(RecipesContext);
  if (!user) throw new Error("useContext deve estar dentro de um Provider");
  return user;
};

export const UserProvider = ({ children }: PropsWithChildren) => {
  const [cardapio, setCardapio] = React.useState<Record<string, string>>(() => {
    const saved = localStorage.getItem("cardapio");
    return saved ? JSON.parse(saved) : {};
  });

  React.useEffect(() => {
    localStorage.setItem("cardapio", JSON.stringify(cardapio));
  }, [cardapio]);
  
  return <RecipesContext.Provider value={{ cardapio, setCardapio }}>{children}</RecipesContext.Provider>;
};
