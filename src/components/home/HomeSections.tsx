import Link from "next/link";
import { ArrowRight, Check, ChevronDown, FileText, Phone, ShieldCheck, Landmark, Stethoscope } from "lucide-react";

// Every statement here matches how the code works today (see src/content/bloodConnect.ts
// and BloodBankClient). Do not add numbers from src/content/claims.ts.

const STEPS = [
    {
        icon: FileText,
        title: "Submit a request",
        text: "Sign in and tell us the blood group, city, area and hospital.",
    },
    {
        icon: ShieldCheck,
        title: "We check and match",
        text: "Our team checks your ID, then looks for registered donors of the same group in your area who agreed to be contacted.",
    },
    {
        icon: Phone,
        title: "You contact the donors",
        text: "We send you the name and phone number of up to 5 donors by email and WhatsApp.",
    },
];

export const HOME_FAQS = [
    {
        question: "Do I need an account to request blood?",
        answer: "Yes. You need to sign in to Pillora to submit a blood request or register as a donor.",
    },
    {
        question: "How are donors matched to my request?",
        answer: "After our team checks your ID, Pillora looks for registered donors with the same blood group in your city and area who agreed to be contacted and have not donated in the last 90 days, and sends you the details of up to 5 of them.",
    },
    {
        question: "Who can see a donor's phone number?",
        answer: "Only a person whose blood request matches the donor's blood group and city, after their ID has been checked. Donors agree to this when they register.",
    },
    {
        question: "Who can register as a donor?",
        answer: "Anyone signed in to Pillora aged 18 to 60 (Pillora's own limit). The blood centre checks your health and eligibility on the day you donate.",
    },
    {
        question: "Can I find hospitals that accept Ayushman Bharat PM-JAY?",
        answer: "Yes. Use the PM-JAY and government scheme filters on the hospitals page. Confirm your eligibility and coverage with the hospital before treatment.",
    },
];

const SCHEMES = [
    { label: "Ayushman Bharat PM-JAY", href: "/hospitals?pmjay=1" },
    { label: "MA Vatsalya", href: "/hospitals?scheme=MA%20Vatsalya" },
    { label: "CGHS", href: "/hospitals?scheme=CGHS" },
    { label: "ESI", href: "/hospitals?scheme=ESI" },
];

export function HowItWorks() {
    return (
        <section className="max-w-7xl mx-auto px-6 pb-16" aria-labelledby="how-heading">
            <h2 id="how-heading" className="text-2xl md:text-3xl font-bold text-gray-900">How Blood Connect works</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {STEPS.map((s, i) => (
                    <li key={s.title} className="relative bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                        <div className="flex items-center gap-3">
                            <span className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                <s.icon className="w-6 h-6 text-blue-600" aria-hidden="true" />
                            </span>
                            <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">Step {i + 1}</span>
                        </div>
                        <h3 className="font-bold text-gray-900 mt-4">{s.title}</h3>
                        <p className="text-sm text-gray-500 mt-2 leading-relaxed">{s.text}</p>
                    </li>
                ))}
            </ol>
            <Link href="/blood-bank?tab=request" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline">
                Request blood now <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
        </section>
    );
}

export function DonorAndSchemes() {
    return (
        <section className="max-w-7xl mx-auto px-6 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-6" aria-label="Donate blood and government schemes">
            <div className="rounded-[2rem] bg-blue-600 p-8 md:p-10 text-white shadow-xl overflow-hidden relative">
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10" aria-hidden="true" />
                <span className="inline-block px-3 py-1 text-xs font-bold bg-white/20 rounded-full">Blood Connect</span>
                <h2 className="text-2xl md:text-3xl font-bold mt-4">Can you donate blood?</h2>
                <ul className="mt-5 space-y-2.5 text-sm md:text-base text-white/90">
                    {["Aged 18 to 60 to register on Pillora", "Weigh at least 45 kg", "No donation in the last 90 days"].map((t) => (
                        <li key={t} className="flex items-center gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            {t}
                        </li>
                    ))}
                </ul>
                <Link href="/blood-bank" className="mt-7 inline-block bg-white text-gray-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors shadow-sm">
                    Become a donor
                </Link>
            </div>

            <div className="rounded-[2rem] bg-white border border-gray-100 p-8 md:p-10 shadow-sm">
                <span className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
                    <Landmark className="w-6 h-6 text-orange-500" aria-hidden="true" />
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-4">Looking for free or low-cost treatment?</h2>
                <p className="text-sm text-gray-500 mt-2">See hospitals that list these government schemes as accepted.</p>
                <ul className="flex flex-wrap gap-2 mt-5">
                    {SCHEMES.map((s) => (
                        <li key={s.label}>
                            <Link href={s.href} className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100 transition-colors">
                                {s.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link href="/hospitals" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline">
                    Browse all hospitals <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <p className="text-xs text-gray-400 mt-4">Confirm your eligibility and coverage with the hospital before treatment.</p>
            </div>
        </section>
    );
}

export function HomeFaq() {
    return (
        <section className="max-w-4xl mx-auto px-6 pt-16" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold text-gray-900 text-center">Questions people ask</h2>
            <div className="mt-8 space-y-3">
                {HOME_FAQS.map((f) => (
                    <details key={f.question} className="group bg-white rounded-2xl border border-gray-100 shadow-sm open:shadow-md transition-shadow">
                        <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 font-bold text-gray-900 [&::-webkit-details-marker]:hidden">
                            {f.question}
                            <ChevronDown className="w-5 h-5 text-gray-400 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className="px-5 pb-5 -mt-1 text-sm text-gray-600 leading-relaxed">{f.answer}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}

export function HospitalStrip() {
    return (
        <section className="max-w-7xl mx-auto px-6 pt-16" aria-label="For hospitals">
            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                        <Stethoscope className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    </span>
                    <div>
                        <h2 className="font-bold text-blue-950 text-lg">Run a hospital or clinic?</h2>
                        <p className="text-sm text-blue-800/80">Online appointment booking, doctor schedules and an AI phone receptionist.</p>
                    </div>
                </div>
                <a href="https://www.pillorahospital.in" className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors shadow-sm shrink-0">
                    Visit Pillora for hospitals <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
            </div>
        </section>
    );
}

