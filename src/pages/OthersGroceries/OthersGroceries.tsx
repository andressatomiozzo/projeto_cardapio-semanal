import Categories from "./Categories";

const OthersGroceries = () => {
  return (
    <main className="customContainer p-4">
      <div className="bg-white text-custom-green-900  px-4 py-2 rounded-xl border border-gray-300 relative">
        <h2 className="text-xl font-semibold">Lista de compras - Variados</h2>
        <Categories />
      </div>
    </main>
  );
};

export default OthersGroceries;
