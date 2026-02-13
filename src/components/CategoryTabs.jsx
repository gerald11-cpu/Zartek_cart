export default function CategoryTabs({
  categories,
  selectedIndex,
  setSelectedIndex,
}) {
  return (
    <div className="flex overflow-x-auto border-b bg-white scrollbar-hide">
      {categories.map((cat, index) => (
        <button
          key={cat.menu_category_id}
          onClick={() => setSelectedIndex(index)}
          className={`px-8 py-3 text-sm whitespace-nowrap flex-shrink-0 min-w-[250px] text-center border-b-2 ${
            selectedIndex === index
              ? "text-red-500 border-red-500"
              : "text-gray-500 border-transparent"
          }`}
        >
          {cat.menu_category}
        </button>
      ))}
    </div>
  );
}
