import { ChevronDown, ChevronLeft, type LucideIcon } from "lucide-react";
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
  icon: LucideIcon;
};

function formatar(qtd: number, un: string) {
  if (un === "g" && qtd >= 1000) return `${qtd / 1000} kg`;
  if (un === "ml" && qtd >= 1000) return `${qtd / 1000} L`;
  if (un === "un") return `${Math.ceil(qtd)} un`;
  if (un === "col") return `${Math.ceil(qtd)} col`;
  return `${qtd} ${un}`;
}

const Categories = ({ itens, category, hidden, icon: Icon }: ICategories) => {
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
        <h3 className="mt-4 font-semibold mb-1">
          <button
            type="button"
            className="cursor-pointer capitalize w-full flex justify-between items-center text-left"
            aria-expanded={!closed.includes(category)}
            onClick={() => toggleCategory(category)}
          >
            <span className="flex items-center gap-2">
              <Icon className="size-4"/>
              {category}
            </span>
            {closed.includes(category) ? <ChevronDown className="size-4" /> : <ChevronLeft className="size-4" />}
          </button>
        </h3>
      )}

      <ul hidden={closed.includes(category)} className="rounded-xl border border-neutral-300 overflow-hidden">
        {itensFiltrados.map((item) => (
          <li key={item.chave} className="py-1 px-2 odd:bg-white even:bg-custom-green-100 border-t first:border-0 border-neutral-300">
            <label className="flex gap-2 items-center cursor-pointer group ">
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
