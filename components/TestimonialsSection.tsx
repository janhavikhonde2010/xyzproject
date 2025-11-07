
import React, { useState, useEffect, useRef } from 'react';
import { StarIcon } from './icons';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Marketing Head, E-commerce Co.',
    quote: "XYZ has revolutionized how we communicate with our customers. Our campaign engagement has skyrocketed, and the chatbot handles 80% of our support queries!",
    avatar: 'https://picsum.photos/seed/person1/100/100',
  },
  {
    name: 'Michael Chen',
    role: 'Founder, Ed-Tech Startup',
    quote: "The platform is incredibly user-friendly. We were able to set up our first bulk messaging campaign in minutes. The results were immediate and impressive.",
    avatar: 'https://picsum.photos/seed/person2/100/100',
  },
  {
    name: 'Jessica Rodriguez',
    role: 'Operations Manager, Travel Agency',
    quote: "The shared inbox feature is a game-changer for our team. We can now collaborate on customer inquiries seamlessly, which has improved our response time by 50%.",
    avatar: 'https://picsum.photos/seed/person3/100/100',
  }
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = window.setTimeout(
      () =>
        setActiveIndex((prevIndex) =>
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        ),
      5000
    );

    return () => {
      resetTimeout();
    };
  }, [activeIndex]);

  return (
    <section className="py-20 lg:py-28 bg-[#FEFFFE]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">Loved by Businesses Like Yours</h2>
          <p className="mt-4 text-lg text-slate-600">
            Don't just take our word for it. Here's what some of our amazing customers have to say about their experience with XYZ.
          </p>
        </div>
        
        <div className="mt-16 max-w-3xl mx-auto overflow-hidden">
          <div
            className="whitespace-nowrap transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="inline-block w-full whitespace-normal align-top px-2">
                <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col h-[280px]">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                  </div>
                  <p className="mt-4 text-slate-600 flex-grow">"{testimonial.quote}"</p>
                  <div className="mt-6 flex items-center">
                    <img className="h-12 w-12 rounded-full object-cover" src={testimonial.avatar} alt={testimonial.name} />
                    <div className="ml-4">
                      <p className="font-semibold text-slate-800">{testimonial.name}</p>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${index === activeIndex ? 'bg-[#138D7F] w-6' : 'bg-gray-300 hover:bg-gray-400'}`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;