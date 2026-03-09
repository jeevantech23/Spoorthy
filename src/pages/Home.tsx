import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, BookOpen, GraduationCap, Baby } from 'lucide-react';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';

export function Home() {
  return (
    <div className="flex flex-col">
      <SEO 
        title="Spoorthy Preschool | Learn, Play, and Grow Together"
        description="Spoorthy Preschool provides a fun, safe, and nurturing environment for your child's early education and development. Offering babysitting, tuition, and teacher training."
        schemaMarkup={{
          "@context": "https://schema.org",
          "@type": "Preschool",
          "name": "Spoorthy Preschool",
          "description": "Spoorthy Preschool provides a fun, safe, and nurturing environment for your child's early education and development.",
          "url": window.location.href,
          "telephone": "+1234567890",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Education Lane",
            "addressLocality": "Cityville",
            "addressRegion": "State",
            "postalCode": "12345",
            "addressCountry": "US"
          }
        }}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-yellow-100 py-24 sm:py-32">
        <div className="absolute inset-0">
          <img
            src="https://picsum.photos/seed/preschool/1920/1080?blur=1"
            alt="Children playing"
            className="h-full w-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-100/90 to-yellow-100/40" />
        </div>
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.5 }}
              className="text-4xl font-extrabold tracking-tight text-green-800 sm:text-6xl"
            >
              Learn, Play, and Grow Together!
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-xl leading-8 text-green-700 font-semibold"
            >
              Spoorthy Preschool provides a fun, safe, and nurturing environment for your child's early education and development.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 flex items-center gap-x-6"
            >
              <Link
                to="/about"
                className="rounded-full bg-green-500 px-8 py-3.5 text-lg font-bold text-white shadow-lg hover:bg-green-600 hover:-translate-y-1 transition-transform"
              >
                Learn More
              </Link>
              <Link
                to="/contact"
                className="text-lg font-bold leading-6 text-green-800 hover:text-green-600 flex items-center gap-2"
              >
                Enroll Now <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-green-500 py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPjxwYXRoIGQ9Ik0wLDEwIEMyNSwwIDc1LDAgMTAwLDEwIEwxMDAsMCBMMCwwIFoiIGZpbGw9IiNmZWYwOGEiLz48L3N2Zz4=')] bg-repeat-x bg-[length:100px_10px]"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
            {[
              { label: 'Happy Kids', value: '500+' },
              { label: 'Expert Teachers', value: '20+' },
              { label: 'Fun Activities', value: '50+' },
              { label: 'Years of Love', value: '10+' },
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                className="flex flex-col gap-y-2"
                whileHover={{ scale: 1.1 }}
              >
                <dt className="text-base font-bold leading-6 text-yellow-200">{stat.label}</dt>
                <dd className="order-first text-4xl font-extrabold tracking-tight text-white sm:text-5xl drop-shadow-md">
                  {stat.value}
                </dd>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Focus Areas */}
      <section className="py-24 sm:py-32 bg-yellow-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-green-800 sm:text-5xl">
              Our Fun Services
            </h2>
            <p className="mt-4 text-xl leading-8 text-green-700 font-medium">
              We offer a variety of programs tailored for your child's growth.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-7xl grid grid-cols-1 gap-8 sm:grid-cols-3">
            {[
              { title: 'Babysitting & Preschool', icon: Baby, desc: 'Nursery, LKG, UKG with a fun and engaging curriculum.', color: 'bg-yellow-400 text-green-800' },
              { title: 'Tuition', icon: BookOpen, desc: 'Comprehensive tuition for 1st STD to 10th STD students.', color: 'bg-green-400 text-white' },
              { title: 'Teacher Training', icon: GraduationCap, desc: 'Nursery Teacher\'s Training Diploma Course.', color: 'bg-orange-400 text-white' },
            ].map((area, index) => (
              <motion.div 
                key={index} 
                whileHover={{ y: -10 }}
                className="flex flex-col items-center text-center rounded-3xl bg-white p-8 shadow-xl border-4 border-yellow-100"
              >
                <div className={`flex h-20 w-20 items-center justify-center rounded-full ${area.color} shadow-inner`}>
                  <area.icon className="h-10 w-10" />
                </div>
                <h3 className="mt-6 text-2xl font-extrabold leading-7 text-green-800">{area.title}</h3>
                <p className="mt-4 text-lg leading-7 text-slate-600 font-medium">{area.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative isolate overflow-hidden bg-yellow-400 px-6 py-24 text-center shadow-2xl sm:rounded-[3rem] sm:px-16 border-8 border-yellow-300">
            <h2 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-green-900 sm:text-5xl">
              Join the Fun Today!
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-xl leading-8 text-green-800 font-semibold">
              Enroll your child in our programs and watch them learn, play, and grow.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/contact"
                className="rounded-full bg-green-600 px-10 py-4 text-lg font-extrabold text-white shadow-lg hover:bg-green-500 hover:scale-105 transition-transform"
              >
                Contact Us Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
