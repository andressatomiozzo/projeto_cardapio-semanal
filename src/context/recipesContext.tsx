import React, { type PropsWithChildren } from "react";

type IRecipesContext = {
  cardapio: Record<string, number>;
  setCardapio: React.Dispatch<React.SetStateAction<Record<string, number>>>;
};

const RecipesContext = React.createContext<IRecipesContext | null>(null);

export const useRecipesContext = () => {
  const user = React.useContext(RecipesContext);
  if (!user) throw new Error("useContext deve estar dentro de um Provider");
  return user;
};

export const UserProvider = ({ children }: PropsWithChildren) => {
  const [cardapio, setCardapio] = React.useState<Record<string, number>>({});

  return <RecipesContext.Provider value={{ cardapio, setCardapio }}>{children}</RecipesContext.Provider>;
};
