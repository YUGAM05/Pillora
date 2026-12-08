"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Droplet, Building2, Search } from "lucide-react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
// Cities the blood request form supports today (BloodBankClient RequestForm).
const BLOOD_CITIES = ["Ahmedabad", "Surendranagar"];

export default function QuickSearch() {
    const router = useRouter();
    const [mode, setMode] = useState<"blood" | "hospital">("blood");
    const [group, setGroup] = useState("B+");
    const [city, setCity] = useState(BLOOD_CITIES[0]);
    const [query, setQuery] = useState("");

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (mode === "blood") {
            const p = new URLSearchParams({ tab: "request", bloodGroup: group, city });
            router.push(`/blood-bank?${p.toString()}`);
        } else {
            const q = query.trim();
            router.push(q ? `/hospitals?q=${encodeURIComponent(q)}` : "/hospitals");
        }
    };

    const tab = (active: boolean) =>
        `inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-colors ${active ? "bg-blue-600 text-white shadow-sm" : "text-gray-600 hover:bg-gray-50"}`;
    const field = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none";

    return (
        <section className="max-w-7xl mx-auto px-6 -mb-4 relative z-20" aria-label="Quick search">
            <form onSubmit={submit} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 md:p-5">
                <div className="flex gap-2 mb-4" role="tablist">
                    <button type="button" role="tab" aria-selected={mode === "blood"} onClick={() => setMode("blood")} className={tab(mode === "blood")}>
                        <Droplet className="w-4 h-4" aria-hidden="true" /> Find blood
                    </button>
                    <button type="button" role="tab" aria-selected={mode === "hospital"} onClick={() => setMode("hospital")} className={tab(mode === "hospital")}>
                        <Building2 className="w-4 h-4" aria-hidden="true" /> Find hospital
                    </button>
                </div>
                {mode === "blood" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3">
                        <label className="block">
                            <span className="sr-only">Blood group</span>
                            <select value={group} onChange={(e) => setGroup(e.target.value)} className={field}>
                                {BLOOD_GROUPS.map((g) => <option key={g} value={g}>Blood group: {g}</option>)}
                            </select>
                        </label>
                        <label className="block">
                            <span className="sr-only">City</span>
                            <select value={city} onChange={(e) => setCity(e.target.value)} className={field}>
                                {BLOOD_CITIES.map((c) => <option key={c} value={c}>City: {c}</option>)}
                            </select>
                        </label>
                        <SubmitButton label="Request blood" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
                        <label className="block">
                            <span className="sr-only">Hospital name or city</span>
                            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Hospital name or city" className={field} />
                        </label>
                        <SubmitButton label="Search hospitals" />
                    </div>
                )}
            </form>
        </section>
    );
}

function SubmitButton({ label }: { label: string }) {
    return (
        <button type="submit" className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors shadow-sm">
            <Search className="w-4 h-4" aria-hidden="true" /> {label}
        </button>
    );
}
