import React, { useState, useEffect } from 'react';
import { BarLoader } from 'react-spinners';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { Link } from 'react-router-dom';
import companies from '../data/companies.json';
import Autoplay from 'embla-carousel-autoplay';
import faqs from '../data/faqs.json';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const LandingPage = () => {
  const [loadingPage, setLoadingPage] = useState(true);

  useEffect(() => {
    // Simulimi i ngarkimit (mund ta zevendesosh me fetch API ose diçka reale)
    const timer = setTimeout(() => {
      setLoadingPage(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loadingPage) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <BarLoader className="mb-4" width={'300px'} color="#6366f1" />
        <p className="text-slate-600">Finding the perfect opportunities for you...</p>
      </div>
    );
  }


  return (
    <main className=" flex flex-col gap-10 sm:gap-20 py-10 sm:py-20">
      <section className=" hero1 text-center">
        <h1 className="flex flex-col items-center justify-center text-4xl font-extrabold text-gray-800 lg:text-7xl tracking-tight py-4 select-none">
          Find Your Dream Job{' '}
          <span className="flex items-center gap-2 sm:gap-6">and get employed</span>
        </h1>
        <p className="text-blue-900 sm:mt-4 text-xs sm:text-xl select-none">
          Explore thousands of job listings or find the perfect candidate
        </p>
        <div className="flex gap-6 justify-center select-none">
          <Link to="/jobs">
            <Button className="text-white mt-10" variant="blue" size="xl">
              Find Jobs
            </Button>
          </Link>
        </div>
      </section>


      <Carousel plugins={[Autoplay({ delay: 2000 })]} className="w-full py-10">
        <CarouselContent className="flex gap-5 sm:gap-20 items-center">
          {companies.map(({ name, id, path }) => (
            <CarouselItem key={id} className="basis-1/3 lg:basis-1/6 flex justify-center">
              <div className="w-36 h-20 flex items-center justify-center">
                <img src={path} alt={name} className="w-full h-full object-contain" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <img
        src="/Hirng-phote.webp"
        alt="Hiring banner"
        className="w-full h-auto max-h-[500px] sm:max-h-[600px] object-cover rounded-xl"
      />

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-transparent shadow-none border border-black text-black cursor-pointer">
          <CardHeader>
            <CardTitle>For Job Seekers</CardTitle>
          </CardHeader>
          <CardContent>Search and apply for jobs, track applications, and more.</CardContent>
        </Card>
        <Card className="bg-transparent shadow-none border border-black text-black cursor-pointer">
          <CardHeader>
            <CardTitle>For Employers</CardTitle>
          </CardHeader>
          <CardContent>Post jobs, applications, and find the best candidates.</CardContent>
        </Card>
      </section>

      <Accordion type="single" collapsible>
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index + 1}`}>
            <AccordionTrigger className="cursor-pointer">{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </main>
  );
};

export default LandingPage;
