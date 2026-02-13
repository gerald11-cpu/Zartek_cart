import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import CategoryTabs from "../components/CategoryTabs";
import DishCard from "../components/DishCard";

const API = "https://zartek-task.vercel.app/api/resto-cafe";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    axios.get(API).then((res) => {
      const menu = res.data.data[0].table_menu_list;
      setCategories(menu);
    });
  }, []);

  if (!categories.length)
    return <div className="p-5">Loading...</div>;

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <CategoryTabs
        categories={categories}
        selectedIndex={selectedIndex}
        setSelectedIndex={setSelectedIndex}
      />

      <div className="p-4 space-y-4">
        {categories[selectedIndex].category_dishes.map((dish) => (
          <DishCard key={dish.dish_id} dish={dish} />
        ))}
      </div>
    </div>
  );
}
