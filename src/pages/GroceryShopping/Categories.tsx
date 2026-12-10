import { Trash } from "lucide-react";
import React from "react";

type ICategories = {
  itens: {
    chave: string;
    name: string;
    un: string;
    qtd: number;
    category: string;
  }[];
  category: string;
};

function formatar(qtd: number, un: string) {
  if (un === "g" && qtd >= 1000) return `${qtd / 1000} kg`;
  if (un === "ml" && qtd >= 1000) return `${qtd / 1000} L`;
  if (un === "un") return `${Math.ceil(qtd)} un`;
  if (un === "col") return `${Math.ceil(qtd)} col`;
  return `${qtd} ${un}`;
}

const Categories = ({ itens, category }: ICategories) => {
  const [comprados, setComprados] = React.useState<Record<string, boolean>>({});
  const [hidden, setHidden] = React.useState<string[]>([]);

  function marcar(chave: string) {
    setComprados({ ...comprados, [chave]: !comprados[chave] });
  }

  const [closed, setClosed] = React.useState<string[]>([]);

  function toggleCategory(category: string) {
    setClosed(
      (prev) =>
        prev.includes(category)
          ? prev.filter((c) => c !== category) // abre
          : [...prev, category], // fecha
    );
  }

  return (
    <>
      {itens.filter((item) => item.category === category).length !== 0 && (
        <h3 className="mt-4 font-semibold">
          <button
            type="button"
            className="cursor-pointer capitalize w-full text-left"
            aria-expanded={!closed.includes(category)}
            onClick={() => toggleCategory(category)}
          >
            {category}
          </button>
        </h3>
      )}

      <ul hidden={closed.includes(category)}>
        {itens
          .filter((item) => item.category === category)
          .filter((item) => !hidden.includes(item.name))
          .map((item) => (
            <li key={item.chave}>
              <label className="flex gap-2 items-center py-1 cursor-pointer group">
                <input type="checkbox" checked={!!comprados[item.chave]} onChange={() => marcar(item.chave)} />
                <span className="group-has-checked:line-through">
                  {item.name} ({formatar(item.qtd, item.un)})
                </span>
                <button className="ml-auto cursor-pointer" onClick={() => setHidden((prev) => [...prev, item.name])}>
                  <Trash className="size-4" />
                </button>
              </label>
            </li>
          ))}
      </ul>
    </>
  );
};

export default Categories;
