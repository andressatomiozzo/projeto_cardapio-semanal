import { Eye, EyeOff, Trash } from "lucide-react";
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
  hidden: boolean;
};

function formatar(qtd: number, un: string) {
  if (un === "g" && qtd >= 1000) return `${qtd / 1000} kg`;
  if (un === "ml" && qtd >= 1000) return `${qtd / 1000} L`;
  if (un === "un") return `${Math.ceil(qtd)} un`;
  if (un === "col") return `${Math.ceil(qtd)} col`;
  return `${qtd} ${un}`;
}

const Categories = ({ itens, category, hidden }: ICategories) => {
  const [closed, setClosed] = React.useState<string[]>([]);
  const [checkedMenu, setCheckedMenu] = React.useState<string[]>(() =>
    JSON.parse(localStorage.getItem("checkedMenu") ?? "[]"),
  );

  function toggleCategory(category: string) {
    setClosed(
      (prev) =>
        prev.includes(category)
          ? prev.filter((c) => c !== category) // abre
          : [...prev, category], // fecha
    );
  }

  function toggleItem(id: string) {
    setCheckedMenu((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  React.useEffect(() => {
    localStorage.setItem("checkedMenu", JSON.stringify(checkedMenu));
  }, [checkedMenu]);


  const itensFiltrados = itens.filter((item) => {
    if (item.category === category) {
      if (hidden && checkedMenu.includes(`${item.category}-${item.name}`)) return false;
      return item;
    }
  });

  return (
    <>
      {itens.filter((item) => item.category === category && ((!hidden && checkedMenu.includes(`${item.category}-${item.name}`)) || (!checkedMenu.includes(`${item.category}-${item.name}`)))).length !== 0 && (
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
        {itensFiltrados.map((item) => (
          <li key={item.chave}>
            <label className="flex gap-2 items-center py-1 cursor-pointer group">
              <input
                type="checkbox"
                checked={checkedMenu.includes(`${item.category}-${item.name}`)}
                onChange={() => toggleItem(`${item.category}-${item.name}`)}
              />
              <span className="group-has-checked:line-through">
                {item.name} ({formatar(item.qtd, item.un)})
              </span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Categories;
