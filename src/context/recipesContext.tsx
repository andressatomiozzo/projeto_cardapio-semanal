import React, { type PropsWithChildren } from "react";

type IRecipe = {
  id: string;
  title: string;
  prepTime: string;
  servings: number;
  category: string;
  instructions: string;
  ingredients: [{ name: string; quantity: number; unit: "g" | "un"; category: string }];
}[];

type IRecipesContext = {
  data: IRecipe | null;
  error: string | null;
  loading: boolean;
};

const RecipesContext = React.createContext<IRecipesContext | null>(null);

export const useRecipesContext = () => {
  const user = React.useContext(RecipesContext);
  if (!user) throw new Error("useContext deve estar dentro de um Provider");
  return user;
};

export const UserProvider = ({ children }: PropsWithChildren) => {
  const [data, setData] = React.useState<IRecipe | null>(null);
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const searchRecipes = async () => {
      try {
        setLoading(true);
        setError("");
        setData(null);
        const response = await fetch("/data.json");
        const json = await response.json();
        if (!response.ok) throw new Error("Resposta na API não está certa");
        setData(json);
      } catch (err) {
        if (err instanceof Error) setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    searchRecipes();
  }, []);

  return <RecipesContext.Provider value={{ data, error, loading }}>{children}</RecipesContext.Provider>;
};
