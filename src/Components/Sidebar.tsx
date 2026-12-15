import axios from "axios";
import React, { useEffect, useState } from "react";
import { useFilter } from "./FilterContext";

//features: search by categories, keywords, min and max, search. Reset feature.

const Sidebar = () => {
  const [categories, setCategories] = useState<string[]>([]);

  const [keywords, setKeywords] = useState<string[]>([
    "Shorts",
    "Trouser",
    "Shirts",
    "Dresses",
    "Shoes",
  ]);

  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    keyword,
    setKeyword,
  } = useFilter();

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

  const handleRadioChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handleMinPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value: string = e.target.value;
    setMinPrice(value ? parseFloat(value) : undefined);
  };

  const handleMaxPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value: string = e.target.value;
    setMaxPrice(value ? parseFloat(value) : undefined);
  };

  const handleKeyword = (keyword: string) => {
    setKeyword(keyword);
  };

  console.log(categories);

  return (
    <div className="w-75 bg-emerald-200 h-screen p-4">
      <section>
        <input
          type="text"
          placeholder="Search Product"
          className="m-2 border-2 rounded px-2"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </section>
      <section className="flex flex-row">
        <input
          type="text"
          placeholder="MIN"
          className="border-2 rounded p-2 w-[45%] mr-[5%]"
          value={minPrice}
          onChange={(e) => handleMinPrice(e)}
        />
        <input
          type="text"
          placeholder="MAX"
          className="border-2 rounded p-2 w-[45%]"
          value={maxPrice}
          onChange={(e) => handleMaxPrice(e)}
        />
      </section>
      <section className="flex flex-col">
        <h2 className="text-2xl font-bold mb-2">Categories</h2>
        {categories.map((category: string, index: number) => (
          <label>
            <input
              className="mr-3"
              type="radio"
              key={index}
              name="category"
              onChange={() => handleRadioChange(category)}
              checked={selectedCategory === category}
            />
            {category}
          </label>
        ))}
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-2">Keywords</h2>
        <div className="mb-4">
          <ul>
            {keywords.map((keyword: string, index: number) => (
              <li
                key={index}
                className="p-2 border bg-gray-400 cursor-pointer"
                onClick={() => handleKeyword(keyword)}
              >
                {keyword}
              </li>
            ))}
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
