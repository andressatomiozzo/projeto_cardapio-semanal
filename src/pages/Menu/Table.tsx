import React from "react";
import { recipes } from "../../content/recipes";
import { useRecipesContext } from "../../context/recipesContext";

type ITable = {
  setOpenCell: React.Dispatch<React.SetStateAction<string | null>>;
};

const DAYS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

const MEALS = [
  { type: "cafe", name: "Café" },
  { type: "almoco", name: "Almoço" },
  { type: "carbo", name: "Carbo" },
  { type: "lanche", name: "Lanche" },
  { type: "janta", name: "Jantar" },
];

const Table = ({ setOpenCell }: ITable) => {
  const { cardapio } = useRecipesContext();

  return (
    <div className="bg-custom-green-100 overflow-x-scroll my-4 pt-2 rounded-xl border border-neutral-200 scrollbar-thumb-custom-green-500 scrollbar-thin">
      <table className="border-collapse">
        <thead>
          <tr className="grid grid-cols-[5.5rem_repeat(7,12rem)] gap-4 w-full mb-2 pr-2">
            <th className="bg-custom-green-100 sticky left-0 z-10 max-w-full"></th>
            {DAYS.map((dia) => (
              <th key={dia} className="text-custom-green-900 max-w-full">
                {dia}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="flex flex-col">
          {MEALS.map((meal) => (
            <tr
              key={meal.type}
              className="bg-white grid grid-cols-[5.5rem_repeat(7,12rem)] gap-4 w-full *:py-3 border-t border-neutral-200 pr-2"
            >
              <td className="bg-white text-custom-green-900 sticky left-0 z-10 pl-4 sm:px-3 flex items-center font-medium border-r border-neutral-200">
                {meal.name}
              </td>
              {DAYS.map((_, i) => {
                const key = `${i}-${meal.type}`;
                const receita = recipes.find((r) => r.name === cardapio[key]);
                return (
                  <td key={key}>
                    <button
                      onClick={() => setOpenCell(key)}
                      className={`text-center p-1 py-2 rounded-md cursor-pointer w-full border ${receita ? "text-custom-terracotta-700 bg-custom-terracotta-100 border-custom-terracotta-300" : "border-dashed text-custom-green-900 bg-custom-green-100 border-custom-green-500"}`}
                    >
                      {receita ? receita.name : "+"}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
