interface Props {
  categories: string[];
  selectedCategories: string[];
  onToggle: (category: string) => void;
  onClear: () => void;
}

export default function CategorySidebar({
  categories,
  selectedCategories,
  onToggle,
  onClear,
}: Props) {
  return (
    <aside className="sticky top-24 w-full lg:w-56">
      <h2 className="mb-6 text-sm font-medium text-slate-700">Categories</h2>

      <div className="space-y-4">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={selectedCategories.length === 0}
            onChange={onClear}
            className="h-5 w-5 rounded border-gray-400 accent-slate-900"
          />

          <span>All</span>
        </label>

        {categories.map((category) => (
          <label
            key={category}
            className="flex cursor-pointer items-center gap-3"
          >
            <input
              type="checkbox"
              checked={selectedCategories.includes(category)}
              onChange={() => onToggle(category)}
              className="h-5 w-5 rounded border-gray-400 accent-slate-900"
            />

            <span className="capitalize">{category.replace(/-/g, " ")}</span>
          </label>
        ))}
      </div>

      <hr className="mt-8 border-gray-300" />
    </aside>
  );
}
