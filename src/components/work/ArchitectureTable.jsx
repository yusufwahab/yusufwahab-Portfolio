export default function ArchitectureTable({ rows }) {
  return (
    <div className="panel overflow-x-auto">
      <table className="w-full min-w-[480px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[var(--border)]">
            {['Layer', 'Tool', 'Purpose'].map((h) => (
              <th key={h} className="mono px-4 py-3 text-xs tracking-[0.12em] text-[var(--muted)] uppercase">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.layer}-${row.tool}`} className="border-b border-[var(--divider)] last:border-b-0">
              <td className="mono px-4 py-3 align-top text-xs text-[var(--amber)]">{row.layer}</td>
              <td className="px-4 py-3 align-top text-sm">{row.tool}</td>
              <td className="px-4 py-3 align-top text-sm text-[var(--soft)]">{row.purpose}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
