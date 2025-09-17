import React, { useState, useEffect, useRef } from 'react';
import type { Testimonial } from '../../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

const QuoteIcon = () => (
    <svg className="w-10 h-10 text-brand-pink opacity-50" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 14">
        <path d="M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z"/>
    </svg>
);

const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  const [isHovered, setIsHovered] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller) {
      // For at skabe en uendelig scroll-effekt, duplikeres indholdet.
      const scrollerContent = Array.from(scroller.children);
      scrollerContent.forEach(item => {
        const duplicatedItem = item.cloneNode(true) as HTMLElement;
        duplicatedItem.setAttribute('aria-hidden', 'true');
        scroller.appendChild(duplicatedItem);
      });
    }
  }, [testimonials]);
  
  // Da CSS håndterer animationen, er der ikke behov for yderligere logik for at styre den
  // `isHovered` vil blive brugt til at tilføje/fjerne en klasse, der pauser animationen

  return (
    <div 
      className="w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-label="Kundeudtalelser"
    >
      <div 
        ref={scrollerRef} 
        className={`flex min-w-full shrink-0 gap-8 py-4 w-max flex-nowrap animate-scroll ${isHovered ? 'animate-pause' : ''}`}
        style={{ animationDuration: '60s' }} // Juster varigheden for at ændre hastigheden
      >
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white p-8 rounded-lg shadow-lg flex flex-col w-[350px] md:w-[400px] flex-shrink-0">
            <QuoteIcon />
            <p className="text-gray-700 italic flex-grow my-4">"{testimonial.quote}"</p>
            <div className="mt-auto text-right">
              <p className="font-bold font-sans text-brand-dark">{testimonial.author}</p>
              <p className="text-sm text-gray-500">{testimonial.relation}</p>
              {testimonial.sourceUrl && (
                <a
                  href={testimonial.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-blue hover:underline mt-2 inline-block transition-colors"
                >
                  Læs original anmeldelse &rarr;
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          to {
            transform: translate(-50%);
          }
        }
        .animate-scroll {
          animation: scroll linear infinite;
        }
        .animate-pause {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default Testimonials;