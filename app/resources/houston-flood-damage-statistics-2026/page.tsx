import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiBarChart2, FiAlertTriangle, FiTrendingUp } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/resources/houston-flood-damage-statistics-2026" },
    title: "Houston Flood & Water Damage Statistics (2025-2026 Report)",
    description: "Annual report on water damage trends and flood statistics in Harris County. Data on average repair costs and top flood zones.",
};

export default function StatisticsPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-50 py-20 text-center">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiBarChart2 /> Industry Report
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
                            Houston Flood & Water Damage Statistics (2025-2026 Report)
                        </h1>
                        <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                            Comprehensive data on storm impact, repair costs, and risk assessment for Harris County property owners.
                        </p>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-4xl mx-auto">
                    <div className="prose prose-lg max-w-none text-slate-600">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Repair Cost Analysis</h2>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h3 className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-4">
                                <FiTrendingUp className="text-blue-600" /> Average Repair Costs
                            </h3>
                            <p className="mb-4">
                                Recent data indicates a sharp rise in restoration costs due to material shortages and increased storm severity. The average cost for <Link href="/storm-flood-damage-repair-houston" className="text-blue-600 font-bold hover:underline">professional flood repair</Link> in Houston has risen by 12% since 2024.
                            </p>
                            <ul className="space-y-2 text-sm bg-slate-50 p-4 rounded-lg">
                                <li className="flex justify-between border-b border-slate-200 pb-2">
                                    <span>Minor Pipe Burst</span>
                                    <span className="font-bold text-slate-900">$3,500 - $6,000</span>
                                </li>
                                <li className="flex justify-between border-b border-slate-200 pb-2">
                                    <span>Sewer Line Backup</span>
                                    <span className="font-bold text-slate-900">$7,000 - $15,000</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Major Flood Event (1ft+)</span>
                                    <span className="font-bold text-slate-900">$40,000+</span>
                                </li>
                            </ul>
                        </div>

                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Top Flood Zones in Harris County</h2>
                        <p className="mb-6">
                            Based on FEMA revised maps and local incident reports, these five areas remain at the highest risk for repeat flooding events:
                        </p>
                        <div className="grid md:grid-cols-2 gap-4 mb-10">
                            {[
                                "Meyerland / Brays Bayou",
                                "Bear Creek / Addicks Reservoir",
                                "Kingwood / San Jacinto River",
                                "Memorial City / Buffalo Bayou",
                                "Katy / Barker Reservoir"
                            ].map((zone, i) => (
                                <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                                    <FiAlertTriangle className="text-red-500 shrink-0" />
                                    <span className="font-medium text-slate-800">{zone}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
                            <h4 className="font-bold text-blue-900 mb-2">Sources</h4>
                            <p className="text-sm m-0">
                                Data compiled from FEMA flood insurance claims (2024-2025), NOAA storm reports, and local contracting cost aggregates.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
