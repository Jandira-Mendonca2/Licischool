import React from "react";
import { FaEdit } from "react-icons/fa";

function Table({
  data,
  columns,
  title,
  description,
  headerContent,
  onEdit,
  actionLabel = "Actualizar",
  renderActions,
}) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
              {title}
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              {description}
            </p>
          </div>

          <div>{headerContent}</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 dark:bg-slate-800">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.accessor}
                  className="p-4 text-left text-slate-700 dark:text-slate-300"
                >
                  {column.header}
                </th>
              ))}

              <th className="p-4 text-left text-slate-700 dark:text-slate-300">
                Acções
              </th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={
                    columns.length + 1
                  }
                  className="p-8 text-center text-slate-500 dark:text-slate-400"
                >
                  Nenhum registo
                  encontrado.
                </td>
              </tr>
            ) : (
              data.map(
                (item, index) => (
                  <tr
                    key={
                      item.id || index
                    }
                    className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    {columns.map(
                      (column) => (
                        <td
                          key={
                            column.accessor
                          }
                          className="p-4 text-slate-700 dark:text-slate-200"
                        >
                          {column.render
                            ? column.render(
                                item,
                              )
                            : item[
                                column
                                  .accessor
                              ]}
                        </td>
                      ),
                    )}

                    <td className="p-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        {renderActions ? (
                          renderActions(
                            item,
                          )
                        ) : (
                          <button
                            onClick={() =>
                              onEdit?.(
                                item,
                              )
                            }
                            disabled={
                              !onEdit
                            }
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <FaEdit />
                            <span className="text-sm font-medium">
                              {
                                actionLabel
                              }
                            </span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ),
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Table;
