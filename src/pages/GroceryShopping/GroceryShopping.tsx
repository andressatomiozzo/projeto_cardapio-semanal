import React from "react";
import { Bean, Beef, BottleWine, Broccoli, Carton, Croissant, Eye, EyeOff, LeafyGreen } from "lucide-react";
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
    <main className="customContainer p-4">
      <div className="bg-white px-4 py-2 rounded-xl border border-gray-300">
        <h2 className="text-xl text-custom-green-900 font-semibold relative">
          Lista de compras - Comida
          <button onClick={() => setHidden((prev: false) => !prev)} className="*:size-4 absolute top-0 right-0 p-2">
            {hidden ? <EyeOff /> : <Eye />}
          </button>
        </h2>

        {itens.length === 0 && <p>Escolha receitas no cardápio para montar a lista.</p>}

        <Categories category="Açougue & Ovos" itens={itens} hidden={hidden} icon={Beef} />
        <Categories category="Hortifruti" itens={itens} hidden={hidden} icon={Broccoli} />
        <Categories category="Laticínios" itens={itens} hidden={hidden} icon={Carton} />
        <Categories category="Mercearia" itens={itens} hidden={hidden} icon={Bean} />
        <Categories category="Molhos" itens={itens} hidden={hidden} icon={BottleWine} />
        <Categories category="Padaria" itens={itens} hidden={hidden} icon={Croissant} />
        <Categories category="Temperos" itens={itens} hidden={hidden} icon={LeafyGreen} />
      </div>
    </main>
  );
};

export default GroceryShopping;
