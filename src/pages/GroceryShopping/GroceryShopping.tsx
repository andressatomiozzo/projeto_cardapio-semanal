import React from "react";
import { useRecipesContext } from "../../context/recipesContext";
import { recipes } from "../../recipes";

function formatar(qtd: number, un: string) {
  if (un === "g" && qtd >= 1000) return `${qtd / 1000} kg`;
  if (un === "ml" && qtd >= 1000) return `${qtd / 1000} L`;
  if (un === "un") return `${Math.ceil(qtd)} un`;
  return `${qtd} ${un}`;
}

const GroceryShopping = () => {
  const lista: Record<string, number> = {};
  const { cardapio } = useRecipesContext();

  const [comprados, setComprados] = React.useState<Record<string, boolean>>({});

  Object.values(cardapio).forEach((idReceita) => {
    const recipe = recipes.find((r) => r.id === idReceita);
    if (!recipe || !recipe.ingredients) return;
    recipe.ingredients.forEach((ing) => {
      const key = ing.name + "|" + ing.un;
      lista[key] = (lista[key] || 0) + ing.qtd;
    });
  });

  const itens = Object.entries(lista)
    .map(([chave, qtd]) => {
      const [nome, un] = chave.split("|");
      return { chave, nome, un, qtd };
    })
    .sort((a, b) => a.nome.localeCompare(b.nome));

  function marcar(chave: string) {
    setComprados({ ...comprados, [chave]: !comprados[chave] });
  }
  return (
    <div>
      <h2>Lista de compras</h2>
      {itens.length === 0 ? (
        <p>Escolha receitas no cardápio para montar a lista.</p>
      ) : (
        <ul>
          {itens.map((item) => (
            <li key={item.chave}>
              <label>
                <input type="checkbox" checked={!!comprados[item.chave]} onChange={() => marcar(item.chave)} />
                <span
                  style={{
                    textDecoration: comprados[item.chave] ? "line-through" : "none",
                  }}
                >
                  {item.nome} ({formatar(item.qtd, item.un)})
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GroceryShopping;
