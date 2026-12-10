import React from "react";
import { recipes } from "../../recipes";
import { useRecipesContext } from "../../context/recipesContext";

type ITable = {
  setOpenCell: React.Dispatch<React.SetStateAction<string | null>>;
};

const DAYS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

const MEALS = [
  { type: "cafe", name: "Café da manhã" },
  { type: "almoco", name: "Almoço" },
  { type: "lanche", name: "Lanche" },
  { type: "janta", name: "Janta" },
];

const Table = ({ setOpenCell }: ITable) => {
  const { cardapio } = useRecipesContext();

  return (
    <table>
      <thead>
        <tr>
          <th></th>
          {DAYS.map((dia) => (
            <th key={dia}>{dia}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {MEALS.map((meal) => (
          <tr key={meal.type}>
            <td>{meal.name}</td>
            {DAYS.map((dia, i) => {
              const key = `${i}-${meal.type}`;
              const receita = recipes.find((r) => r.id === cardapio[key]);
              return (
                <td key={key}>
                  <button onClick={() => setOpenCell(key)}>{receita ? receita.name : "+"}</button>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
