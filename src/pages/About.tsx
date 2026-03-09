import { motion } from 'motion/react';
import { SEO } from '../components/SEO';

export function About() {
  return (
    <div className="bg-yellow-50 py-24 sm:py-32">
      <SEO 
        title="About Us | Spoorthy Preschool"
        description="Learn about Spoorthy Preschool's mission, vision, and core values. We provide a safe, stimulating, and fun learning environment for your child."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h1 className="text-3xl font-extrabold tracking-tight text-green-800 sm:text-5xl">About Spoorthy Preschool</h1>
          <p className="mt-6 text-xl leading-8 text-green-700 font-medium">
            Spoorthy Preschool was founded with a vision to create a joyful and nurturing environment where every child can discover, learn, and grow.
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 items-center">
          <div className="flex flex-col gap-y-8">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-green-800">Our Mission</h2>
              <p className="mt-4 text-lg leading-7 text-slate-600 font-medium">
                To provide a safe, stimulating, and fun learning environment that fosters the cognitive, social, and emotional development of every child.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-green-800">Our Vision</h2>
              <p className="mt-4 text-lg leading-7 text-slate-600 font-medium">
                A world where every child is empowered with a strong foundation of knowledge, creativity, and confidence to build a bright future.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://picsum.photos/seed/kids/800/600"
              alt="Kids playing"
              className="aspect-[4/3] w-full rounded-[2rem] bg-yellow-100 object-cover shadow-xl border-8 border-white"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 bg-green-500 p-8 rounded-[2rem] shadow-xl hidden sm:block border-4 border-white transform -rotate-6">
              <p className="text-4xl font-extrabold text-white">10+</p>
              <p className="text-yellow-200 font-bold mt-1">Years of Fun</p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-32 max-w-7xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-green-800 text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Playful Learning', desc: 'We believe children learn best when they are having fun and exploring.' },
              { title: 'Care & Compassion', desc: 'Every child is treated with love, respect, and understanding.' },
              { title: 'Creativity', desc: 'We encourage imagination and creative expression in all activities.' },
            ].map((value, index) => (
              <motion.div 
                key={index} 
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-3xl border-4 border-yellow-200 shadow-md"
              >
                <h3 className="text-2xl font-extrabold text-green-700">{value.title}</h3>
                <p className="mt-4 text-lg text-slate-600 font-medium">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
