const options = [
  { id: 'all', label: 'Todos' },
  { id: 'available', label: 'Não presenteados' },
  { id: 'gifted', label: 'Já presenteados' },
]

export default function GiftStatusFilter({ active, onChange }) {
  return (
    <div
      className="grid w-full grid-cols-3 gap-1.5 sm:flex sm:w-auto sm:flex-wrap sm:justify-center sm:gap-2"
      role="tablist"
      aria-label="Filtrar por presenteado"
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          role="tab"
          aria-selected={active === option.id}
          onClick={() => onChange(option.id)}
          className={`w-full min-w-0 rounded-full px-0.5 py-2 text-[10px] font-medium leading-tight tracking-tight whitespace-nowrap transition min-[380px]:px-1 min-[380px]:text-[11px] sm:w-auto sm:px-4 sm:text-sm sm:tracking-normal ${
            active === option.id
              ? 'bg-olive text-white shadow-md'
              : 'border border-cream-dark bg-white/80 text-stone hover:border-olive/40'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
