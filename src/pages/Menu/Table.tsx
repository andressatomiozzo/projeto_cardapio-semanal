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
    <div className="bg-amber-50 overflow-x-scroll my-4 pt-2 pb-4 pr-2 rounded-xl border border-amber-200 scrollbar-thumb-amber-100 scrollbar-thin">
      <table>
        <thead>
          <tr className="grid grid-cols-[4rem_repeat(7,12rem)] sm:grid-cols-[5rem_repeat(7,12rem)] gap-1 w-full mb-2">
            <th className="bg-amber-50 sticky left-0 z-10 max-w-full"></th>
            {DAYS.map((dia) => (
              <th key={dia} className="max-w-full">
                {dia}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="flex flex-col gap-1 ">
          {MEALS.map((meal) => (
            <tr
              key={meal.type}
              className="grid grid-cols-[4rem_repeat(7,12rem)] sm:grid-cols-[5rem_repeat(7,12rem)] gap-1 w-full"
            >
              <td className="bg-amber-50 sticky left-0 z-10 p-1 sm:px-3 font-semibold text-right ring-4 ring-amber-50">
                {meal.name}
              </td>
              {DAYS.map((_, i) => {
                const key = `${i}-${meal.type}`;
                const receita = recipes.find((r) => r.name === cardapio[key]);
                return (
                  <td key={key}>
                    <button
                      onClick={() => setOpenCell(key)}
                      className="bg-white text-center shadow p-1 rounded-md cursor-pointer w-full"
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
