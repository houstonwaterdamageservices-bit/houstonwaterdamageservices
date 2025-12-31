import { FiCheckCircle } from "react-icons/fi";
import Link from "next/link";

interface ServiceOverviewProps {
    title: string;
    paragraphs: string[];
    bulletPoints: string[];
    internalLinks?: Array<{ text: string; href: string; keyword: string }>;
}

export default function ServiceOverview({
    title,
    paragraphs,
    bulletPoints,
    internalLinks
}: ServiceOverviewProps) {
    return (
        <section className="py-16 sm:py-20 bg-neutral-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-8 text-center">
                    {title}
                </h2>

                <div className="prose prose-lg max-w-none mb-8">
                    {paragraphs.map((paragraph, index) => {
                        // Check if this paragraph should include internal links
                        let content = paragraph;
                        if (internalLinks && internalLinks.length > 0) {
                            internalLinks.forEach(link => {
                                if (paragraph.includes(link.keyword)) {
                                    content = paragraph.replace(
                                        link.keyword,
                                        `<a href="${link.href}" class="text-primary-600 hover:text-primary-700 font-semibold underline">${link.text}</a>`
                                    );
                                }
                            });
                        }

                        return (
                            <p
                                key={index}
                                className="text-gray-700 leading-relaxed mb-6"
                                dangerouslySetInnerHTML={{ __html: content }}
                            />
                        );
                    })}
                </div>

                <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-bold text-primary-900 mb-4">What We Cover:</h3>
                    <ul className="space-y-3">
                        {bulletPoints.map((point, index) => (
                            <li key={index} className="flex items-start">
                                <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                                <span className="text-gray-700">{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
