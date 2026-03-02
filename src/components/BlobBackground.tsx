import C from '../styles/colors'

export function BlobBackground() {
  return (
    <div className="blobs">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="blob blob-4" />
      <svg className="blob-dots-tr" width="200" height="200">
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 8 }).map((_, c) => (
            <circle key={`${r}-${c}`} cx={c * 25 + 12} cy={r * 25 + 12} r="2.5" fill={C.primary} />
          ))
        )}
      </svg>
      <svg className="blob-dots-bl" width="140" height="140">
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 6 }).map((_, c) => (
            <circle key={`${r}-${c}`} cx={c * 25 + 12} cy={r * 25 + 12} r="2.5" fill={C.pink} />
          ))
        )}
      </svg>
    </div>
  )
}
