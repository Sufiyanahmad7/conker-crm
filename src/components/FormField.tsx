interface Props {
  label: string
  type?: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
}

export function FormField({ label, type = 'text', placeholder, value, onChange }: Props) {
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      <input
        className="field-input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  )
}
