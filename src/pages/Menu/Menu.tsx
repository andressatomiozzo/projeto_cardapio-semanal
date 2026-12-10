import { Sparkles, Trash } from "lucide-react";
import React from "react";
import Button from "../../components/ui/Button";
import { recipes } from "../../recipes";
import { useRecipesContext } from "../../context/recipesContext";
import Table from "./Table";
import Modal from "./Modal";

const Menu = () => {
  const [openCell, setOpenCell] = React.useState<string | null>(null);
  const { cardapio, setCardapio } = useRecipesContext();

  return (
    <main className="bg-violet-50 p-4 flex flex-col">
      <div className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col justify-between gap-4 items-center md:flex-row">
        <h2 className="text-xl text-center font-semibold">Planejamento da Semana</h2>
        <div className="flex flex-col gap-2 xs:flex-row">
          <Button
            icon={Sparkles}
            text="Preencher com o padrão"
            className="border-green-300 bg-green-50 text-green-900 hover:bg-green-100"
          />
          <Button
            icon={Trash}
            text="Limpar semana"
            className="border-red-300 bg-red-50 text-red-900 sm:border-neutral-300 sm:bg-neutral-50 sm:text-neutral-900 sm:hover:border-red-300 sm:hover:bg-red-50 sm:hover:text-red-900"
          />
        </div>
      </div>
      <Table setOpenCell={setOpenCell}/>
      <Modal openCell={openCell} setOpenCell={setOpenCell}/>
    </main>
  );
};

export default Menu;
