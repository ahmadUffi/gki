import { router } from "@inertiajs/react";

export default function Pagination({ data, preserveScroll = true }) {
    if (!data || !data.links || data.links.length <= 3) {
        return null;
    }

    const handlePageChange = (url) => {
        if (!url) return;

        router.get(
            url,
            {},
            {
                preserveScroll,
                preserveState: true,
                only: ["vipGuests"],
            },
        );
    };

    return (
        <div className="flex items-center justify-center gap-1 px-4 py-4 bg-white border-t border-gray-200">
            {data.links.map((link, index) => {
                // Previous button
                if (index === 0) {
                    return (
                        <button
                            key={index}
                            onClick={() => handlePageChange(link.url)}
                            disabled={!link.url}
                            className="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>
                    );
                }

                // Next button
                if (index === data.links.length - 1) {
                    return (
                        <button
                            key={index}
                            onClick={() => handlePageChange(link.url)}
                            disabled={!link.url}
                            className="flex items-center justify-center w-9 h-9 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    );
                }

                // Page numbers
                return (
                    <button
                        key={index}
                        onClick={() => handlePageChange(link.url)}
                        disabled={!link.url}
                        className={`
                            w-9 h-9 flex items-center justify-center
                            text-sm font-medium rounded transition-colors
                            ${
                                link.active
                                    ? "bg-gray-900 text-white"
                                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                            }
                            disabled:opacity-50 disabled:cursor-not-allowed
                        `}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                );
            })}
        </div>
    );
}
