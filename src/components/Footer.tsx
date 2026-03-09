import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-green-800 text-green-100">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-white">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 text-green-800">
                <Heart className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                Spoorthy Preschool
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-green-100">
              Nurturing young minds through quality education, care, and fun learning experiences.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-green-300 hover:text-yellow-400">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-green-300 hover:text-yellow-400">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-green-300 hover:text-yellow-400">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/about" className="text-sm hover:text-yellow-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-yellow-400">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm hover:text-yellow-400">
                  Blog & News
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-yellow-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Our Focus
            </h3>
            <ul className="mt-4 space-y-2">
              <li className="text-sm">Babysitting & Preschool</li>
              <li className="text-sm">Tuition (1st - 10th STD)</li>
              <li className="text-sm">Teacher Training Course</li>
              <li className="text-sm">Child Development</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="h-5 w-5 flex-shrink-0 text-yellow-400" />
                <span>Sri Raghavendra Nilaya, Aarya Marg, Malemar, Derebail, Konchady, Mangaluru, Karnataka 575006</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-5 w-5 flex-shrink-0 text-yellow-400" />
                <span>0824 245 7975</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-5 w-5 flex-shrink-0 text-yellow-400" />
                <span>hello@spoorthypreschool.org</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-green-700 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Spoorthy Educational & Charitable Trust. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
