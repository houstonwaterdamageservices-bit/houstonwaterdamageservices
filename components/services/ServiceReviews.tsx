import { FiStar } from "react-icons/fi";

interface Review {
    name: string;
    location: string;
    rating: number;
    text: string;
}

interface ServiceReviewsProps {
    reviews: Review[];
}

export default function ServiceReviews({ reviews }: ServiceReviewsProps) {
    return (
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-4">
                        What Our Customers Say
                    </h2>
                    <p className="text-xl text-gray-600">
                        Real experiences from Houston homeowners and businesses
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-neutral-50 p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                        >
                            {/* Star Rating */}
                            <div className="flex mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <FiStar key={i} className="text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-700 mb-4 italic">"{review.text}"</p>

                            {/* Reviewer Info */}
                            <div className="border-t border-gray-300 pt-4">
                                <p className="font-bold text-primary-900">{review.name}</p>

                                <p className="text-sm text-gray-600">{review.location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
