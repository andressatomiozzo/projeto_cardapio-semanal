import React from "react";
import { Dot, Trash, X } from "lucide-react";
import { useRecipesContext } from "../../context/recipesContext";
import { recipes } from "../../content/recipes";

type IModal = {
  openCell: string | null;
  setOpenCell: React.Dispatch<React.SetStateAction<string | null>>;
};

const Modal = ({ openCell, setOpenCell }: IModal) => {
  const { cardapio, setCardapio } = useRecipesContext();

  const openType = openCell ? openCell.split("-")[1] : null;
  let option;
  if (openType) option = recipes.filter((r) => r.category.includes(openType));

  function escolher(name: string) {
    if (!openCell) return;
    setCardapio({ ...cardapio, [openCell]: name });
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
      <div className="absolute top-0 left-0 right-0 w-full h-full bg-[#00000055] z-40 flex">
        <div className="bg-custom-green-100 rounded-lg w-80 py-2 px-4 m-auto flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <h2 className="text-custom-green-900 font-semibold text-lg">Escolha uma receita</h2>
            <div className="*:p-2">
              {cardapio[openCell] && (
                <button onClick={remove}>
                  <Trash className="size-4" />
                </button>
              )}
              <button onClick={() => setOpenCell(null)}>
                <X className="size-4" />
              </button>
            </div>
          </div>
          <ul className="flex flex-col items-center gap-1 mb-2 max-h-80 overflow-y-scroll scrollbar-thin ">
            {option &&
              option
                .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
                .map((r) => (
                  <li key={r.name} className="w-full py-1 rounded-lg bg-white  border border-neutral-200 ">
                    <button
                      onClick={() => escolher(r.name)}
                      className="w-full text-left flex py-0.5 px-2 cursor-pointer"
                    >
                      {r.name}
                    </button>
                  </li>
                ))}
          </ul>
        </div>
      </div>
    );
  return null;
};

export default Modal;
