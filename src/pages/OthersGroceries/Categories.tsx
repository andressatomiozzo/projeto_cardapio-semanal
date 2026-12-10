import React from "react";
import { othersProducts } from "../../content/othersProducts";
import { ChevronDown, Eye, EyeOff, Trash } from "lucide-react";

const Categories = () => {
  const categories = Object.entries(othersProducts[0]);

  const [closed, setClosed] = React.useState<string[]>(categories.map(([category]) => category));

  function toggleCategory(category: string) {
    setClosed(
      (prev) =>
        prev.includes(category)
          ? prev.filter((c) => c !== category) // abre
          : [...prev, category], // fecha
    );
  }

  const [checked, setChecked] = React.useState<string[]>(() => JSON.parse(localStorage.getItem("checked") ?? "[]"));
  const [hidden, setHidden] = React.useState(() => JSON.parse(localStorage.getItem("hidden") ?? "false"));

  React.useEffect(() => {
    localStorage.setItem("checked", JSON.stringify(checked));
  }, [checked]);

  React.useEffect(() => {
    localStorage.setItem("hidden", JSON.stringify(hidden));
  }, [hidden]);

  function toggleItem(id: string) {
    setChecked((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  return (
    <>
      <button onClick={() => setHidden((prev: false) => !prev)} className="*:size-4 absolute top-2 right-3 p-2">
        {hidden ? <EyeOff /> : <Eye />}
      </button>
      {categories.map(([category, items]) => (
        <div key={category} className="my-2">
          {items.filter((item) => !checked.includes(`${category}-${item}`)).length === 0 && hidden ? null : 
          <h3 className="font-semibold capitalize">
            <button
              type="button"
              className="cursor-pointer capitalize w-full text-left flex items-center justify-between"
              aria-expanded={!closed.includes(category)}
              onClick={() => toggleCategory(category)}
              style={{
                textDecoration:
                  items.filter((item) => !checked.includes(`${category}-${item}`)).length === 0
                    ? "line-through"
                    : "none",
              }}
            >
              {category}
              <ChevronDown className="size-4" />
            </button>
          </h3>}

          <ul hidden={closed.includes(category)}>
            {hidden
              ? items
                  .filter((item) => !checked.includes(`${category}-${item}`))
                  .map((item) => (
                    <li key={item} className="flex gap-2 items-center py-1">
                      <label className="flex gap-2 items-center cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={checked.includes(`${category}-${item}`)}
                          onChange={() => toggleItem(`${category}-${item}`)}
                        />
                        <span className="group-has-checked:line-through">{item}</span>
                      </label>
                    </li>
                  ))
              : items.map((item) => (
                  <li key={item} className="flex gap-2 items-center py-1">
                    <label className="flex gap-2 items-center cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={checked.includes(`${category}-${item}`)}
                        onChange={() => toggleItem(`${category}-${item}`)}
                      />
                      <span className="group-has-checked:line-through">{item}</span>
                    </label>
                  </li>
                ))}
          </ul>
        </div>
      ))}
    </>
  );
};

export default Categories;
