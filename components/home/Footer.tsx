import Link from "next/link";
import Image from "next/image";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Logo - Separate at Top */}
                <div className="mb-8">
                    <Image
                        src="/logo/logo.png"
                        alt="Houston Water Damage Services"
                        width={180}
                        height={54}
                        className="h-10 w-auto"
                        style={{ height: "120px" }}
                    />
                </div>

                {/* 4 Columns Grid: Contact Info + 3 Link Sections */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Column 1: Contact Info */}
                    <div>
                        <div className="space-y-3">
                            <div className="flex items-start">
                                <FiMapPin className="text-primary-400 mt-1 mr-3 flex-shrink-0" />
                                <span className="text-sm">
                                    Serving Houston, TX<br />
                                    and Surrounding Areas
                                </span>
                            </div>
                            <div className="flex items-center">
                                <FiPhone className="text-primary-400 mr-3 flex-shrink-0" />
                                <a
                                    href="tel:7135550199"
                                    className="text-sm hover:text-white transition-colors"
                                >
                                    (713) 555-0199
                                </a>
                            </div>
                            <div className="flex items-center">
                                <FiMail className="text-primary-400 mr-3 flex-shrink-0" />
                                <a
                                    href="mailto:help@houstonwaterdamgeservices.com"
                                    className="text-sm hover:text-white transition-colors break-all"
                                >
                                    help@houstonwaterdamgeservices.com
                                </a>
                            </div>
                            <div className="flex items-start">
                                <FiClock className="text-primary-400 mt-1 mr-3 flex-shrink-0" />
                                <span className="text-sm">
                                    24/7 Emergency Response<br />
                                    Available Every Day
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-sm hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-sm hover:text-white transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/service-areas" className="text-sm hover:text-white transition-colors">
                                    Service Areas
                                </Link>
                            </li>
                            <li>
                                <Link href="/reviews" className="text-sm hover:text-white transition-colors">
                                    Reviews
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-sm hover:text-white transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Our Services</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="/emergency-restoration-houston"
                                    className="text-sm hover:text-white transition-colors"
                                >
                                    Emergency Restoration
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/water-damage-restoration-houston-tx"
                                    className="text-sm hover:text-white transition-colors"
                                >
                                    Water Damage Restoration
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/fire-damage-restoration-houston"
                                    className="text-sm hover:text-white transition-colors"
                                >
                                    Fire Damage Restoration
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/mold-removal-houston"
                                    className="text-sm hover:text-white transition-colors"
                                >
                                    Mold Removal
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/sewage-cleanup-houston"
                                    className="text-sm hover:text-white transition-colors"
                                >
                                    Sewage Cleanup
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/storm-damage-restoration-houston"
                                    className="text-sm hover:text-white transition-colors"
                                >
                                    Storm Damage Restoration
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Emergency CTA */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Need Help Now?</h4>
                        <p className="text-sm mb-4">
                            Water damage emergencies require immediate attention. Call us now for 24/7 emergency service.
                        </p>
                        <a
                            href="tel:7135550199"
                            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors shadow-lg"
                        >
                            Call (713) 555-0199
                        </a>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 text-center text-sm">
                    <p>
                        © {currentYear} Houston Water Damage Services. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
