import React from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRecipesContext } from "../../context/recipesContext";
import { recipes } from "../../content/recipes";
import Categories from "./Categories";

const GroceryShopping = () => {
  const lista: Record<string, number> = {};
  const { cardapio } = useRecipesContext();
  
  const [hidden, setHidden] = React.useState(() => JSON.parse(localStorage.getItem("hidden") ?? "false"));
  React.useEffect(() => {
    localStorage.setItem("hidden", JSON.stringify(hidden));
  }, [hidden]);

  Object.values(cardapio).forEach((nomeReceita) => {
    const recipe = recipes.find((r) => r.name === nomeReceita);
    if (!recipe || !recipe.ingredients) return;
    recipe.ingredients.forEach((ing) => {
      const key = ing.name + "|" + ing.un + "|" + ing.category;
      lista[key] = (lista[key] || 0) + ing.qtd;
    });
  });

  const itens = Object.entries(lista)
    .map(([chave, qtd]) => {
      const [name, un, category] = chave.split("|");
      return { chave, name, un, qtd, category };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main className="p-4">
      <div className="bg-white px-4 py-2 rounded-xl border border-gray-300">
        <h2 className="text-xl font-semibold relative">
          Lista de compras - Comida
          <button onClick={() => setHidden((prev: false) => !prev)} className="*:size-4 absolute top-0 right-0 p-2">
            {hidden ? <EyeOff /> : <Eye />}
          </button>
        </h2>

        {itens.length === 0 && <p>Escolha receitas no cardápio para montar a lista.</p>}

        <Categories category="Açougue & Ovos" itens={itens} hidden={hidden}  />
        <Categories category="Hortifruti" itens={itens} hidden={hidden}  />
        <Categories category="Laticínios" itens={itens} hidden={hidden}  />
        <Categories category="Mercearia" itens={itens} hidden={hidden}  />
        <Categories category="Molhos" itens={itens} hidden={hidden}  />
        <Categories category="Padaria" itens={itens} hidden={hidden}  />
        <Categories category="Temperos" itens={itens} hidden={hidden}  />
      </div>
    </main>
  );
};

export default GroceryShopping;
