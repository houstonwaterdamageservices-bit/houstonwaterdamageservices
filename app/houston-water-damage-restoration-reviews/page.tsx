import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { FiStar, FiMapPin, FiUser, FiPlayCircle } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/houston-water-damage-restoration-reviews" },
    title: "Water Damage Restoration Reviews | Houston Customer Stories",
    description: "Read real reviews from Houston homeowners and businesses. See before & after photos of our water damage restoration work in Katy, The Heights, and more.",
};

export default function ReviewsPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-[#0B1120] py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Real Customer Reviews & Testimonials
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Don't just take our word for it. See why Houston trusts us for emergency water damage restoration.
                        </p>
                        <div className="flex items-center justify-center gap-2 text-yellow-400 text-2xl">
                            <FiStar className="fill-current" />
                            <FiStar className="fill-current" />
                            <FiStar className="fill-current" />
                            <FiStar className="fill-current" />
                            <FiStar className="fill-current" />
                            <span className="text-white text-lg ml-2 font-bold">5.0 Star Average</span>
                        </div>
                    </div>
                </section>

                <section className="py-20 px-4 max-w-7xl mx-auto">
                    {/* Placeholder for Google Reviews Widget */}
                    <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl h-64 flex items-center justify-center mb-20">
                        <span className="text-gray-400 font-bold text-lg">[Google Reviews Widget Integration Placeholder]</span>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Success Stories & Case Studies</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Case Study 1 */}
                        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                            <div className="aspect-video bg-gray-200 relative group">
                                <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold bg-gray-200">Before / After Photo</div>
                                <div className="absolute top-4 left-4 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm flex items-center gap-1">
                                    <FiMapPin /> Katy, TX
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="font-bold text-xl text-gray-900 mb-2">Flooded Katy Living Room</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    "A pipe burst at 2 AM. The team arrived in 45 minutes, extracted the water, and saved our hardwood floors."
                                </p>
                                <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                                    <FiUser className="text-gray-400" /> Sarah J.
                                </div>
                            </div>
                        </div>

                        {/* Case Study 2 */}
                        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                            <div className="aspect-video bg-gray-200 relative group">
                                <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold bg-gray-200">Before / After Photo</div>
                                <div className="absolute top-4 left-4 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm flex items-center gap-1">
                                    <FiMapPin /> The Heights
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="font-bold text-xl text-gray-900 mb-2">Historic Home Mold Save</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    "We found mold in the attic. They handled the remediation discreetly and protected our historic plaster walls."
                                </p>
                                <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                                    <FiUser className="text-gray-400" /> Michael R.
                                </div>
                            </div>
                        </div>

                        {/* Case Study 3 */}
                        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                            <div className="aspect-video bg-gray-200 relative group">
                                <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold bg-gray-200 text-center">Video Testimonial<br />Placeholder</div>
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all cursor-pointer">
                                    <FiPlayCircle className="text-6xl text-white opacity-80 group-hover:opacity-100" />
                                </div>
                                <div className="absolute top-4 left-4 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm flex items-center gap-1">
                                    <FiMapPin /> Downtown
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="font-bold text-xl text-gray-900 mb-2">Commercial Office Recovery</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    "Fastest response I've ever seen. They got our office back up and running after the sprinkler system failed."
                                </p>
                                <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                                    <FiUser className="text-gray-400" /> David L. - Business Owner
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
