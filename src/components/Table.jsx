export default function Table({ columns, data, onRowClick, renderCell }) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            {columns.map((col, i) => (
              <th key={i} className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              onClick={() => onRowClick?.(row)}
              className={`border-b border-gray-200 ${onRowClick ? 'hover:bg-gray-50 cursor-pointer' : ''}`}
            >
              {Object.entries(row).map(([key, val], j) => (
                <td key={j} className="px-6 py-3 text-sm text-gray-700">
                  {renderCell ? renderCell(key, val, row) : val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
