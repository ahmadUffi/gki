import { useState, useEffect, useRef } from "react";
import axios from "axios";

// Highlight bagian teks yang cocok dengan query
function HighlightText({ text, query }) {
    if (!query || !text) return <span>{text}</span>;
    const regex = new RegExp(
        `(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
        "gi",
    );
    const parts = text.split(regex);
    return (
        <span>
            {parts.map((part, i) =>
                regex.test(part) ? (
                    <mark
                        key={i}
                        className="bg-emerald-100 text-emerald-800 rounded px-0.5 not-italic font-bold"
                    >
                        {part}
                    </mark>
                ) : (
                    <span key={i}>{part}</span>
                ),
            )}
        </span>
    );
}

export default function MemberSearchCombobox({ onSelect, errors }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const debounceRef = useRef(null);
    const isSelectingRef = useRef(false);
    const justSelectedRef = useRef(false);

    useEffect(() => {
        // Skip fetch jika baru saja memilih item
        if (justSelectedRef.current) {
            justSelectedRef.current = false;
            return;
        }

        if (query.length < 2) {
            setResults([]);
            setShowDropdown(false);
            return;
        }
        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(async () => {
            setLoading(true);
            try {
                const res = await axios.get(route("member.family.search"), {
                    params: { q: query },
                });
                setResults(res.data);
                setShowDropdown(true);
            } catch {
                setResults([]);
            } finally {
                setLoading(false);
            }
        }, 300);
        return () => clearTimeout(debounceRef.current);
    }, [query]);

    const handleSelect = (item) => {
        isSelectingRef.current = false;
        justSelectedRef.current = true; // tandai agar useEffect skip fetch
        onSelect(item);
        setQuery(item.full_name);
        setShowDropdown(false);
        setResults([]);
    };

    return (
        <div className="relative">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
                Cari Anggota{" "}
                <span className="text-slate-400 font-normal">
                    (nama atau nomor ID)
                </span>
            </label>
            <div className="relative">
                <input
                    type="text"
                    className="w-full px-4 py-3.5 bg-slate-50 border border-transparent rounded-lg focus:bg-white focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100/50 transition-all font-medium text-slate-800"
                    placeholder="Ketik minimal 2 karakter..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onBlur={() => {
                        // Tunda penutupan dropdown agar onClick item sempat terpanggil
                        setTimeout(() => {
                            if (!isSelectingRef.current) {
                                setShowDropdown(false);
                            }
                        }, 150);
                    }}
                />
                {loading && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <i className="ri-loader-4-line animate-spin text-slate-400"></i>
                    </div>
                )}
            </div>
            {errors?.nomor_id && (
                <p className="text-xs text-red-500 mt-1">{errors.nomor_id}</p>
            )}
            {showDropdown && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
                    {results.length === 0 ? (
                        <div className="px-4 py-3 text-sm text-slate-500 text-center">
                            Tidak ada anggota ditemukan
                        </div>
                    ) : (
                        results.map((item) => (
                            <button
                                key={item.user_id}
                                type="button"
                                onMouseDown={() => {
                                    isSelectingRef.current = true;
                                }}
                                onClick={() => handleSelect(item)}
                                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-emerald-50 transition-colors text-left border-b border-slate-50 last:border-0"
                            >
                                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                                    {item.full_name
                                        ?.substring(0, 2)
                                        .toUpperCase()}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-800">
                                        <HighlightText
                                            text={item.full_name}
                                            query={query}
                                        />
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        <HighlightText
                                            text={
                                                item.nomor_id ??
                                                "Belum ada nomor ID"
                                            }
                                            query={query}
                                        />
                                    </p>
                                </div>
                            </button>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
