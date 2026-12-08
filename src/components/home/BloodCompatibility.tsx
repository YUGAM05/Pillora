"use client";
import { useState } from "react";

// Standard red cell compatibility: which donor groups a patient can receive from.
const RECEIVE_FROM: Record<string, string[]> = {
    "O-": ["O-"],
    "O+": ["O+", "O-"],
    "A-": ["A-", "O-"],
    "A+": ["A+", "A-", "O+", "O-"],
    "B-": ["B-", "O-"],
    "B+": ["B+", "B-", "O+", "O-"],
    "AB-": ["AB-", "A-", "B-", "O-"],
    "AB+": ["AB+", "AB-", "A+", "A-", "B+", "B-", "O+", "O-"],
};
const GROUPS = Object.keys(RECEIVE_FROM);

export default function BloodCompatibility() {
    const [group, setGroup] = useState("B+");
    const donors = RECEIVE_FROM[group];
    const canGiveTo = GROUPS.filter((g) => RECEIVE_FROM[g].includes(group));

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Which blood groups match yours?</h2>
            <p className="text-sm text-gray-500 mt-2">Tap your blood group.</p>
            <div className="flex flex-wrap gap-2 mt-5" role="group" aria-label="Your blood group">
                {GROUPS.map((g) => (
                    <button
                        key={g}
                        type="button"
                        onClick={() => setGroup(g)}
                        aria-pressed={g === group}
                        className={`min-w-[3.5rem] px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${g === group ? "bg-blue-600 text-white border-blue-600 shadow-sm" : "bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:text-blue-600"}`}
                    >
                        {g}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6" aria-live="polite">
                <Result title={`${group} can receive from`} groups={donors} />
                <Result title={`${group} can donate to`} groups={canGiveTo} />
            </div>
            <p className="text-xs text-gray-400 mt-4">
                General red blood cell compatibility. The hospital always decides which blood is used for a patient.
            </p>
        </div>
    );
}

function Result({ title, groups }: { title: string; groups: string[] }) {
    return (
        <div className="bg-blue-50/60 rounded-xl p-4">
            <p className="text-sm font-bold text-blue-900">{title}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
                {groups.map((g) => (
                    <span key={g} className="px-2.5 py-1 rounded-lg bg-white text-blue-700 text-xs font-bold border border-blue-100">{g}</span>
                ))}
            </div>
        </div>
    );
}
