"use client";

export default function PortalTable({
  columns = [],
  data = [],
  renderMobileCard,
  keyExtractor = (item, index) => item?._id || item?.id || index,
  emptyTitle = "No records found",
  emptyDescription = "There are no items matching your criteria.",
  isLoading = false,
  loading = false,
  isFetching = false,
  emptyMessage,
  className = "",
  tableClassName = "",
  onRowClick,
  selectedRowId,
}) {
  const showLoading = isLoading || loading;
  const resolvedEmptyTitle = emptyTitle || "No records found";
  const resolvedEmptyDescription =
    emptyDescription || emptyMessage || "There are no items matching your criteria.";

  if (showLoading) {
    return (
      <div className="animate-pulse rounded-xl border border-slate-200/80 bg-white overflow-hidden">
        <div className="h-10 border-b border-slate-100 bg-slate-50" />
        <div className="divide-y divide-slate-100">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-3.5">
              <div className="h-9 w-9 shrink-0 rounded-full bg-slate-100" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-1/3 rounded bg-slate-200/80" />
                <div className="h-3 w-1/4 rounded bg-slate-100" />
              </div>
              <div className="hidden sm:block h-5 w-20 rounded-full bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center">
        <h3 className="text-sm font-semibold text-slate-800">{resolvedEmptyTitle}</h3>
        <p className="mt-1 text-xs text-slate-500">{resolvedEmptyDescription}</p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border-0 lg:border lg:border-slate-200/80 bg-transparent lg:bg-white lg:shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      {/* Indeterminate refetch bar */}
      {isFetching && (
        <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 h-0.5 overflow-hidden bg-yellow-100">
          <div className="h-full w-1/3 animate-pulse bg-yellow-500" />
        </div>
      )}

      {/* Desktop table (>= 1024px) */}
      <div className={`hidden lg:block overflow-x-auto w-full transition-opacity ${isFetching ? "opacity-75" : "opacity-100"}`}>
        <table className={`w-full min-w-full border-collapse text-left ${tableClassName}`}>
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium uppercase tracking-wider text-slate-500">
              {columns.map((col, idx) => (
                <th
                  key={col.key || idx}
                  className={`px-4 py-2.5 ${
                    col.align === "right"
                      ? "text-right"
                      : col.align === "center"
                      ? "text-center"
                      : "text-left"
                  } ${col.headerClassName || ""}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-[13px]">
            {data.map((item, index) => {
              const rowKey = keyExtractor(item, index);
              const isSelected = selectedRowId && rowKey === selectedRowId;
              return (
                <tr
                  key={rowKey}
                  onClick={() => onRowClick && onRowClick(item)}
                  className={`transition-colors duration-100 ${
                    onRowClick ? "cursor-pointer" : ""
                  } ${
                    isSelected
                      ? "bg-yellow-50/70"
                      : "bg-white hover:bg-slate-50/80"
                  }`}
                >
                  {columns.map((col, idx) => (
                    <td
                      key={col.key || idx}
                      className={`px-4 py-3 align-middle text-slate-700 ${
                        col.align === "right"
                          ? "text-right"
                          : col.align === "center"
                          ? "text-center"
                          : "text-left"
                      } ${col.cellClassName || ""}`}
                    >
                      {col.render ? col.render(item, index) : item[col.key]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile & tablet cards (< 1024px) */}
      <div className={`block lg:hidden space-y-2.5 transition-opacity ${isFetching ? "opacity-75" : "opacity-100"}`}>
        {data.map((item, index) => {
          const rowKey = keyExtractor(item, index);
          const isSelected = selectedRowId && rowKey === selectedRowId;
          return (
            <div
              key={rowKey}
              onClick={() => onRowClick && onRowClick(item)}
              className={`rounded-xl border bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors ${
                onRowClick ? "cursor-pointer active:bg-slate-50" : ""
              } ${
                isSelected ? "border-yellow-400 bg-yellow-50/40" : "border-slate-200/80"
              }`}
            >
              {renderMobileCard ? (
                renderMobileCard(item, index)
              ) : (
                <div className="space-y-2 min-w-0">
                  {columns.map((col, idx) => (
                    <div
                      key={col.key || idx}
                      className="flex items-start justify-between gap-3 text-xs min-w-0"
                    >
                      <span className="shrink-0 font-medium text-slate-500">
                        {col.header}
                      </span>
                      <div className="min-w-0 break-words text-right text-slate-800">
                        {col.render ? col.render(item, index) : item[col.key]}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
