import React from "react";
import { useRecipesContext } from "../../context/recipesContext";
import { recipes } from "../../recipes";

type IModal = {
  openCell: string | null;
  setOpenCell: React.Dispatch<React.SetStateAction<string | null>>;
};

const Modal = ({ openCell, setOpenCell }: IModal) => {
  const { cardapio, setCardapio } = useRecipesContext();

  const openType = openCell ? openCell.split("-")[1] : null;
  let option;
  if (openType) option = recipes.filter((r) => r.category.includes(openType));

  function escolher(id: number) {
    if (!openCell) return;
    setCardapio({ ...cardapio, [openCell]: id });
    setOpenCell(null);
  }

  function remove() {
    if (!openCell) return;
    const copy = { ...cardapio };
    delete copy[openCell];
    setCardapio(copy);
    setOpenCell(null);
  }
  if (openCell)
    return (
      <div>
        <div>
          <h2>Escolha uma receita</h2>
          {option &&
            option.map((r) => (
              <button key={r.id} onClick={() => escolher(r.id)}>
                {r.name}
              </button>
            ))}
          {cardapio[openCell] && <button onClick={remove}>Remover escolha</button>}
          <button onClick={() => setOpenCell(null)}>Fechar</button>
        </div>
      </div>
    );
  return null;
};

export default Modal;
