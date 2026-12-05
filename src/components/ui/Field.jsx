import { useId } from 'react'

export default function Field({ label, error, options, placeholder, ...props }) {
  const id = useId()
  const Control = options ? 'select' : 'input'
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}</label>
      <Control
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        placeholder={options ? undefined : placeholder}
        className={`h-12 w-full min-w-0 rounded-xl border bg-white px-4 text-base md:text-sm ${error ? 'border-red-600' : 'border-line focus:border-brand-dark'}`}
        {...props}
      >
        {options ? [
          <option key="" value="">{placeholder}</option>,
          ...options.map((o) => <option key={o} value={o}>{o}</option>),
        ] : null}
      </Control>
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  )
}
