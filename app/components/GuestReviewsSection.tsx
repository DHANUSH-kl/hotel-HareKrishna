// app/components/GuestReviewsSection.tsx
"use client";

import { useEffect } from "react";

const reviews = [
  {
    id: 1,
    name: "Sanjay Iyer",
    rating: 5,
    review: "The filter coffee served here is the best I've had outside of traditional coffee houses. A perfect start to every morning.",
  },
  {
    id: 2,
    name: "Kavita Menon",
    rating: 5,
    review: "Perfect for family vacations. Kids loved the open spaces and we appreciated the safety measures throughout the property.",
  },
  {
    id: 3,
    name: "Aarav Patel",
    rating: 5,
    review: "The authenticity of the South Indian Thali took me back to my grandmother's cooking. The hospitality here is unmatched in Mysore.",
  },
  {
    id: 4,
    name: "Meera Reddy",
    rating: 5,
    review: "Perfect location for temple visits. The rooms are spacious and the connecting suites were ideal for our large family gathering.",
  },
  {
    id: 5,
    name: "Jonathan Wright",
    rating: 5,
    review: "An oasis of calm. The Masala Dosa is a must-try. I appreciate the clean, minimalist design of the entire property.",
  },
  {
    id: 6,
    name: "Sarthak Gupta",
    rating: 5,
    review: "Excellent value for money. Staff went above and beyond to arrange our local transport. Will definitely return.",
  },
  {
    id: 7,
    name: "Priya Nair",
    rating: 5,
    review: "A culinary delight. We came for the rooms but stayed for the incredible North Indian curries. Highly recommended.",
  },
  {
    id: 8,
    name: "Rajesh Kumar",
    rating: 5,
    review: "As a frequent business traveler, I appreciate the quiet rooms and reliable service. The conference facilities were perfect.",
  },
  {
    id: 9,
    name: "Anjali Sharma",
    rating: 5,
    review: "The traditional Mysore-style decor is beautiful. We felt like royalty staying here. Staff attention to detail is exceptional.",
  },
  {
    id: 10,
    name: "Vikram Singh",
    rating: 5,
    review: "Best hospitality in Mysore! The staff helped us plan our entire temple circuit. Parking facility is secure and spacious.",
  },
];

const ReviewCard = ({ review }: { review: typeof reviews[0] }) => {
  return (
    <div className="w-[350px] sm:w-[400px] bg-white border border-stone-100 p-6 sm:p-8 md:p-10 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-300 flex flex-col h-[260px] sm:h-[280px] flex-shrink-0">
      {/* Stars */}
      <div className="flex gap-1 text-emerald-600 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className="w-4 h-4 sm:w-5 sm:h-5 fill-current"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      {/* Review Text */}
      <div className="flex-grow mb-4">
        <p className="text-base sm:text-lg md:text-lg text-stone-600 leading-relaxed font-light italic line-clamp-4">
          "{review.review}"
        </p>
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-stone-100 mb-3"></div>

      {/* Name - Always at bottom */}
      <h4 className="font-serif text-lg sm:text-xl text-[#0F392B] tracking-tight">
        {review.name}
      </h4>
    </div>
  );
};

export default function GuestReviewsSection() {
  useEffect(() => {
    // Pause animation on hover
    const track = document.querySelector('.animate-scroll');
    if (track) {
      const handleMouseEnter = () => {
        track.classList.add('paused');
      };
      const handleMouseLeave = () => {
        track.classList.remove('paused');
      };
      
      track.addEventListener('mouseenter', handleMouseEnter);
      track.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        track.removeEventListener('mouseenter', handleMouseEnter);
        track.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);

  return (
    <section id="reviews" className="relative py-16 sm:py-20 md:py-24 overflow-hidden bg-[#FDFDFB]">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-12 sm:mb-16 text-center">
        <span className="text-emerald-700 font-medium tracking-wide uppercase text-sm">Testimonials</span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#0F392B] mt-4 tracking-tight leading-[1.1]">
          Stories from our guests
        </h2>
        <p className="text-base sm:text-lg text-stone-500 mt-4 sm:mt-6 max-w-2xl mx-auto leading-relaxed">
          Discover why travelers choose us for their spiritual journeys and culinary adventures in the heart of Mysore.
        </p>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full group">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-[#FDFDFB] to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-[#FDFDFB] to-transparent pointer-events-none"></div>

        {/* Moving Track */}
        <div className="flex gap-4 sm:gap-6 w-max animate-scroll pl-4 sm:pl-6">
          {/* Original Set */}
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
          
          {/* Duplicate Set for Infinite Loop */}
          {reviews.map((review) => (
            <ReviewCard key={`duplicate-${review.id}`} review={review} />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 60s linear infinite;
        }
        .animate-scroll.paused {
          animation-play-state: paused;
        }
        @media (max-width: 640px) {
          .animate-scroll {
            animation: scroll 40s linear infinite;
          }
        }
        .line-clamp-4 {
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}