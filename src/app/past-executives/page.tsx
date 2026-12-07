import type { Metadata } from "next";
import Link from "next/link";
import { executiveYears } from "@/data/team";

export const metadata: Metadata = {
    title: "Past Executives | IEEE McMaster Student Branch",
    description: "Explore the IEEE McMaster Student Branch executive roster by year.",
};

export default function PastExecutivesPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFB] px-6 pb-24 pt-36 sm:px-8">
            <div className="mx-auto max-w-5xl">
                <div className="mb-12">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#00629B]">Our history</p>
                    <h1 className="mb-4 font-['Space_Grotesk'] text-4xl font-bold text-[#0F1419] sm:text-5xl">Executive Roster</h1>
                    <p className="max-w-2xl text-lg leading-relaxed text-[#536471]">
                        The people who have helped lead IEEE McMaster, organized by academic year.
                    </p>
                </div>

                <div className="space-y-10">
                    {executiveYears.map(({ year, members, note }) => (
                        <section key={year} aria-labelledby={`year-${year}`} className="relative border-l-2 border-[#D5E7F1] pl-7 sm:pl-10">
                            <span aria-hidden="true" className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-[#F8FAFB] bg-[#00629B]" />
                            <h2 id={`year-${year}`} className="mb-6 font-['Space_Grotesk'] text-2xl font-bold text-[#00629B]">{year}</h2>
                            {note && <p className="mb-5 text-sm text-[#536471]">{note}</p>}
                            <div className="grid gap-4 sm:grid-cols-2">
                                {members.map((member) => (
                                    <article key={`${year}-${member.name}`} className="rounded-2xl border border-[#E7ECF0] bg-white p-6 shadow-sm">
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-ieee-blue to-ieee-accent font-['Space_Grotesk'] text-lg font-bold text-white" aria-hidden="true">
                                                {member.initials}
                                            </div>
                                            <div>
                                                <h3 className="font-['Space_Grotesk'] text-lg font-bold text-[#0F1419]">{member.name}</h3>
                                                <p className="mt-1 text-sm leading-relaxed text-[#536471]">{member.role}</p>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                <p className="mt-12 text-sm text-[#536471]">
                    <Link href="/#team" className="font-semibold text-[#00629B] hover:underline">← Back to the current team</Link>
                </p>
            </div>
        </main>
    );
}
