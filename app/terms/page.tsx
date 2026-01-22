import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/terms" },
    title: "Terms of Service | Houston Water Damage Services",
    description: "Terms of Service for Houston Water Damage Services. Please read these terms carefully before using our services.",
};

export default function TermsPage() {
    return (
        <>
            <Header />
            <main className="pt-32 pb-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-slate-900 mb-8">Terms of Service</h1>
                    <p className="text-slate-500 mb-8">Last Updated: {new Date().toLocaleDateString()}</p>

                    <div className="prose prose-slate max-w-none text-slate-600">
                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Agreement to Terms</h2>
                            <p className="mb-4">
                                These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Houston Water Damage Services ("we," "us" or "our"), concerning your access to and use of the houstonwaterdamageservices.com website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the "Site").
                            </p>
                            <p className="mb-4">
                                You agree that by accessing the Site, you have read, understood, and agree to be bound by all of these Terms of Service. If you do not agree with all of these Terms of Service, then you are expressly prohibited from using the Site and you must discontinue use immediately.
                            </p>
                        </section>

                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Intellectual Property Rights</h2>
                            <p className="mb-4">
                                Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
                            </p>
                        </section>

                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Emergency Services</h2>
                            <p className="mb-4">
                                While we strive to provide 24/7 emergency response, we cannot guarantee specific arrival times due to factors beyond our control, including but not limited to traffic conditions, weather events, and prior service commitments. Emergency service availability is subject to capacity.
                            </p>
                        </section>

                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Limitations of Liability</h2>
                            <p className="mb-4">
                                In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the site, even if we have been advised of the possibility of such damages.
                            </p>
                        </section>

                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Governing Law</h2>
                            <p className="mb-4">
                                These Terms shall be governed by and defined following the laws of the State of Texas. Houston Water Damage Services and yourself irrevocably consent that the courts of Texas shall have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms.
                            </p>
                        </section>

                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Contact Us</h2>
                            <p className="mb-4">
                                In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:
                            </p>
                            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                                <p className="font-bold text-slate-900">Houston Water Damage Services</p>
                                <p>Phone: +1 (305) 399-8248</p>
                                <p>Email: help@houstonwaterdamgeservices.com</p>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
