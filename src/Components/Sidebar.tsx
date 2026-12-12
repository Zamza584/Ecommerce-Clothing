import axios from "axios";
import { useEffect, useState } from "react";

//features: search by categories, keywords, min and max, search. Reset feature.

const Sidebar = () => {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    axios
      .get(
        "https://apidojo-hm-hennes-mauritz-v1.p.rapidapi.com/categories/v2/list?lang=eng&country=us",
        {
          headers: {
            "X-RapidAPI-Key": import.meta.env.VITE_XRapidAPIKey,
            "X-RapidAPI-Host": import.meta.env.VITE_XRapidAPIHost,
          },
        },
      )
      .then((response) => {
        const siteStruct = response.data.siteStructure;
        let categoriesList: string[] = [];

        for (let i = 0; i < siteStruct.length; i++) {
          categoriesList.push(siteStruct[i].title);
        }

        setCategories(categoriesList);
      });
  }, []);
  console.log(categories);

  return (
    <div className="w-75 bg-emerald-200 h-screen p-4">
      <section>
        <input
          type="text"
          placeholder="Search Product"
          className="m-2 border-2 rounded px-2"
        />
      </section>
      <section className="flex flex-row">
        <input
          type="text"
          placeholder="MIN"
          className="border-2 rounded p-2 w-[45%] mr-[5%]"
        />
        <input
          type="text"
          placeholder="MAX"
          className="border-2 rounded p-2 w-[45%]"
        />
      </section>
      <section className="flex flex-col">
        <h2 className="text-2xl font-bold mb-2">Categories</h2>
        {categories.map((category) => (
          <label>
            <input className="mr-3" type="radio" name="category" />
            {category}
          </label>
        ))}
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-2">Keywords</h2>
        <div className="mb-4">
          <ul>
            <li>keyword 1</li>
            <li>keyword 2</li>
            <li>keyword 3</li>
            <li>keyword 4</li>
            <li>keyword 5</li>
          </ul>
        </div>
      </section>
      <button className="rounded-3xl p-4 bg-green-800 text-white cursor-pointer">
        Reset Filters
      </button>
    </div>
  );
};

export default Sidebar;
