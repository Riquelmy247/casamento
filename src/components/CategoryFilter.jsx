import { giftCategoryLabels } from '../data/giftRegistry'

const keys = Object.keys(giftCategoryLabels)

export default function CategoryFilter({ active, onChange }) {
  return (
    <div
      className="grid w-full grid-cols-3 gap-1.5 sm:flex sm:w-auto sm:flex-wrap sm:justify-center sm:gap-2"
      role="tablist"
      aria-label="Filtrar por categoria"
    >
      <button
        type="button"
        role="tab"
        aria-selected={active === 'all'}
        onClick={() => onChange('all')}
        className={`w-full rounded-full px-2 py-2 text-xs font-medium whitespace-nowrap transition sm:w-auto sm:px-4 sm:text-sm ${
          active === 'all'
            ? 'bg-olive text-white shadow-md'
            : 'border border-cream-dark bg-white/80 text-stone hover:border-olive/40'
        }`}
      >
        Todas
      </button>
      {keys.map((key) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={active === key}
          onClick={() => onChange(key)}
          className={`w-full rounded-full px-2 py-2 text-xs font-medium whitespace-nowrap transition sm:w-auto sm:px-4 sm:text-sm ${
            active === key
              ? 'bg-olive text-white shadow-md'
              : 'border border-cream-dark bg-white/80 text-stone hover:border-olive/40'
          }`}
        >
          {giftCategoryLabels[key]}
        </button>
      ))}
    </div>
  )
}
