import { useEffect, useState } from 'react';
import { BookOpen, HeartPulse, Users, Leaf, Baby, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const iconMap: Record<string, any> = {
  BookOpen,
  HeartPulse,
  Users,
  Leaf,
  Baby,
  GraduationCap,
};

export function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        setServices(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch services:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-yellow-50 py-24 sm:py-32 min-h-screen">
      <SEO 
        title="Our Programs | Spoorthy Preschool"
        description="Explore our fun and engaging programs including babysitting, tuition, and teacher training courses."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h1 className="text-3xl font-extrabold tracking-tight text-green-800 sm:text-5xl">Our Fun Programs</h1>
          <p className="mt-4 text-xl leading-8 text-green-700 font-medium">
            We offer a variety of programs tailored for your child's growth and learning.
          </p>
        </motion.div>

        {loading ? (
          <div className="mt-16 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-500 border-t-transparent"></div>
          </div>
        ) : (
          <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || BookOpen;
              return (
                <motion.div 
                  key={service.id} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="flex flex-col bg-white rounded-3xl p-8 shadow-lg border-4 border-yellow-200 transition-shadow hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow-300 text-green-800 mb-6 shadow-inner">
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <h2 className="text-2xl font-extrabold leading-7 text-green-800">{service.title}</h2>
                  <p className="mt-4 text-lg leading-7 text-slate-600 font-medium flex-1">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
