import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import ProductList from '../components/shop/ProductList';
import CourseCard from '../components/courses/CourseCard';
import WorkshopCard from '../components/courses/WorkshopCard';
import Testimonials from '../components/common/Testimonials';
import Gallery from '../components/common/Gallery';
import Spinner from '../components/common/Spinner';
import { MOCK_TESTIMONIALS, MOCK_GALLERY_IMAGES } from '../constants';
import { getProducts } from '../api/productApi';
import { getCourses, getWorkshops } from '../api/courseApi';
import type { Product, Course, Workshop } from '../types';

/**
 * The landing page of the application.
 */
const HomePage: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);
  const [nextWorkshop, setNextWorkshop] = useState<Workshop | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [productsData, coursesData, workshopsData] = await Promise.all([
          getProducts(),
          getCourses(),
          getWorkshops(),
        ]);
        setFeaturedProducts(productsData.slice(0, 3));
        setFeaturedCourses(coursesData.slice(0, 2));
        
        // Find the single next available workshop
        const availableWorkshops = workshopsData
            .filter(w => w.spotsAvailable > 0)
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        
        setNextWorkshop(availableWorkshops.length > 0 ? availableWorkshops[0] : null);

      } catch (error) {
        console.error("Failed to load homepage data", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);


  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="text-center bg-white p-12 rounded-lg shadow-xl">
        <h1 className="text-5xl md:text-6xl font-extrabold text-brand-dark font-sans mb-4">Velkommen til Bugtaleri.dk</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-8">
          Oplev magien ved bugtaleri med Sine! Find sjove shows, unikke dukker og lær selv kunsten med vores onlinekurser.
        </p>
        <div className="space-x-4">
          <Link to="/shows">
            <Button variant="primary">Se Shows</Button>
          </Link>
          <Link to="/shop">
            <Button variant="secondary">Gå til Webshop</Button>
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section>
        <h2 className="text-4xl font-bold text-center text-brand-dark font-sans mb-10">Udvalgte Produkter</h2>
        {isLoading ? <Spinner /> : <ProductList products={featuredProducts} />}
        <div className="text-center mt-10">
          <Link to="/shop">
            <Button>Se alle produkter</Button>
          </Link>
        </div>
      </section>

      {/* Featured Courses & Workshops Section */}
      <section>
        <h2 className="text-4xl font-bold text-center text-brand-dark font-sans mb-10">Kurser & Workshops</h2>
        {isLoading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredCourses.map(course => <CourseCard key={course.id} course={course} />)}
            {nextWorkshop && <WorkshopCard key={nextWorkshop.id} workshop={nextWorkshop} />}
            
            {/* Private Workshop CTA Card */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col group">
                <Link to="/book-workshop" className="flex flex-col flex-grow">
                  <img className="w-full h-48 object-cover" src="https://picsum.photos/seed/private-workshop/600/400" alt="Gruppe af mennesker til en workshop" />
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold font-sans text-brand-dark mb-2">Book en Workshop</h3>
                    <p className="text-gray-600 flex-grow mb-4">Skræddersyet til institutioner, firmaer og private arrangementer. Få en unik og lærerig oplevelse.</p>
                    <div className="mt-auto pt-4 border-t">
                       <p className="text-brand-blue font-semibold group-hover:underline">Læs mere & send forespørgsel &rarr;</p>
                    </div>
                  </div>
                </Link>
              </div>
          </div>
        )}
        <div className="text-center mt-12">
            <Link to="/courses">
            <Button>Se alle kurser & workshops</Button>
            </Link>
        </div>
      </section>
      
      {/* About Sine Section - Link to Portfolio */}
      <section className="mt-12 lg:mt-20">
        <Link to="/portfolio" className="block group focus:outline-none focus:ring-4 focus:ring-brand-accent focus:ring-offset-4 rounded-lg">
            <div 
              className="bg-white rounded-lg shadow-xl grid lg:grid-cols-3 items-center overflow-hidden transition-shadow duration-300 group-hover:shadow-2xl"
              aria-label="Se Sines portfolio"
            >
              <div className="lg:col-span-1 bg-brand-primary p-8 h-full flex justify-center items-center order-first lg:order-none">
                  <div className="p-4 relative">
                      <img src="https://picsum.photos/seed/sine/300/300" alt="Sine" className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover shadow-lg border-4 border-brand-accent transform group-hover:scale-105 transition-transform duration-300" />
                       <div className="absolute inset-0 rounded-full bg-brand-dark bg-opacity-0 group-hover:bg-opacity-50 flex items-center justify-center transition-all duration-300">
                        <span className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">Se Portfolio</span>
                      </div>
                  </div>
              </div>
              <div className="lg:col-span-2 p-8 md:p-12 relative">
                   <svg aria-hidden="true" className="absolute top-0 right-0 h-full w-auto text-brand-pink opacity-10 -translate-y-1/4 translate-x-1/4" width="404" height="784" fill="none" viewBox="0 0 404 784">
                      <defs>
                          <pattern id="de316486-4029-42d3-8971-ab76b88543d5" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                          <rect x="0" y="0" width="4" height="4" className="text-gray-200" fill="currentColor" />
                          </pattern>
                      </defs>
                      <rect width="404" height="784" fill="url(#de316486-4029-42d3-8971-ab76b88543d5)" />
                  </svg>
                   <div className="relative">
                      <h2 className="text-4xl font-bold text-brand-dark font-sans mb-4">Mød Sine</h2>
                      <p className="text-gray-700 leading-relaxed text-lg mb-8">
                          Sine er en passioneret bugtaler med over 29 års erfaring i at underholde børn og voksne. Hendes karriere strækker sig fra de første spæde optrædener i 90'erne til de store scener i dag. Med en unik blanding af humor, varme og teknisk dygtighed skaber hun uforglemmelige øjeblikke for sit publikum. Hendes mission er at sprede glæde og inspirere den næste generation af bugtalere.
                      </p>
                      <div className="text-brand-blue font-semibold group-hover:underline">
                        Udforsk hendes karriere &rarr;
                      </div>
                  </div>
              </div>
            </div>
        </Link>
      </section>

      {/* Testimonials Section */}
      <section>
        <h2 className="text-4xl font-bold text-center text-brand-dark font-sans mb-10">Hvad Kunderne Siger</h2>
        <Testimonials testimonials={MOCK_TESTIMONIALS} />
      </section>

      {/* Gallery Section */}
      <section>
        <h2 className="text-4xl font-bold text-center text-brand-dark font-sans mb-10">Galleri fra Shows</h2>
        <Gallery images={MOCK_GALLERY_IMAGES} />
      </section>
    </div>
  );
};

export default HomePage;