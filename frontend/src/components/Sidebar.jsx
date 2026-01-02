export default function Sidebar({
  categories,
  selectedCategory,
  onSelect
}) {
  return (
    <div className="w-72 border-r p-4 space-y-2">
      {categories.map(cat => (
        <div
          key={cat._id}
          onClick={() => onSelect(cat._id)}
          className={`cursor-pointer p-2 rounded ${
            selectedCategory === cat._id
              ? "bg-blue-100 text-blue-600 font-semibold"
              : "hover:bg-gray-100"
          }`}
        >
          {cat.name}
        </div>
      ))}
    </div>
  );
}
