export default function TableResponse({ table }) {
    return (
      <div className="mt-2 border dark:border-gray-700 rounded">
        <table className="w-full">
          <thead className="bg-gray-300 dark:bg-gray-700">
            <tr>
              {table.columns.map((col, i) => (
                <th key={i} className="p-2">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={i} className="border-b dark:border-gray-600">
                {row.map((cell, index) => (
                  <td key={index} className="p-2">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-1 text-sm opacity-70">{table.description}</p>
      </div>
    );
  }
  