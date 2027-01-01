import React from "react";

const FeedbackTable = ({ visitors = [], onViewFull }) => {
  // Max 6 items visible at a time, scrollable if more
  const maxVisibleItems = 6;
  const containerHeight = maxVisibleItems * 76; // Approx. each item height ~76px including padding
  const formatSatisfaction = (value) =>
    Number.isFinite(value) ? `${value.toFixed(1)}/5` : "N/A";

  return (
    <div
      className="border border-[#7400EA] rounded-xl bg-white shadow-sm p-4 sm:p-6 dark:bg-gray-900 dark:text-gray-200 overflow-y-auto"
      style={{ maxHeight: `${containerHeight}px` }}
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Visitor Insights
      </h3>

      {visitors.length > 0 ? (
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {visitors.map((v) => (
            <li key={v.id} className="py-2">
              <button
                type="button"
                onClick={() => onViewFull?.(v)}
                className="w-full rounded-lg px-2 py-3 sm:py-4 text-left transition hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:hover:bg-gray-800/70"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-800 dark:text-white">
                      {v.displayName || v.alias || "Anonymous"}{" "}
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        ({v.office})
                      </span>
                    </h4>

                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300 line-clamp-2 break-all">
                      {v.comment || "No feedback given."}
                    </p>

                    <p className="text-xs text-gray-400 mt-1">{v.date}</p>
                    {v.manualEntry && (
                      <p className="text-xs text-gray-400">
                        Manually encoded:{" "}
                        {v.encodedAt?.toDate?.().toLocaleString() || "waiting to sync"}
                      </p>
                    )}
                    <p className="text-xs text-indigo-600 mt-1 dark:text-indigo-300">
                      Click to view full feedback
                    </p>
                  </div>

                  <div className="text-yellow-500 font-semibold whitespace-nowrap">
                    {formatSatisfaction(v.satisfaction)}
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-400 text-sm py-6">
          No Feedback Records Found
        </p>
      )}
    </div>
  );
};

export default FeedbackTable;