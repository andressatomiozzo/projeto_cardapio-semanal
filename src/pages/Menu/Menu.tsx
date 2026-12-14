import React from "react";
import { Presentation, Sparkles, Trash } from "lucide-react";
import Button from "../../components/ui/Button";
import Table from "./Table";
import Modal from "./Modal";

const Menu = () => {
  const [openCell, setOpenCell] = React.useState<string | null>(null);

  return (
    <main className="bg-p-50 p-4 flex flex-col">
      <div className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col justify-between gap-4 items-center md:flex-row">
        <h2 className="text-custom-green-900 text-xl text-center font-semibold flex gap-2 items-center"><Presentation className="size-5"/> Planejamento da Semana</h2>
        <div className="flex flex-col gap-2 xs:flex-row">
          <Button
            icon={Sparkles}
            text="Preencher com o padrão"
            className="border-custom-green-300 bg-custom-green-100 text-custom-green-900 hover:bg-custom-green-200"
          />
          <Button
            icon={Trash}
            text="Limpar semana"
            className="border-red-300 bg-red-50 text-red-900 sm:border-neutral-300 sm:bg-neutral-50 sm:text-neutral-900 sm:hover:border-red-300 sm:hover:bg-red-50 sm:hover:text-red-900"
          />
        </div>
      </div>
      <Table setOpenCell={setOpenCell} />
      <Modal openCell={openCell} setOpenCell={setOpenCell} />
    </main>
  );
};

export default Menu;
