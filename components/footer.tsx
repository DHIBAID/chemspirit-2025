import Link from "next/link"
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-dark-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-sansation font-bold text-brand-primary mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-light-accent mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href="mailto:chemspirit2025@iith.ac.in"
                    className="font-roboto hover:text-light-accent transition-colors duration-200"
                  >
                    chem.spirit@chy.iith.ac.in
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-light-accent mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href="tel:+919876543210"
                    className="font-roboto hover:text-light-accent transition-colors duration-200"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-light-accent mt-0.5 flex-shrink-0" />
                <div className="font-roboto">
                  <p>Department of Chemistry</p>
                  <p>IIT Hyderabad, Kandi, Sangareddy</p>
                  <p>Telangana - 502285, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-sansation font-bold text-brand-primary mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link
                href="/committee"
                className="block text-white hover:text-light-accent transition-colors duration-200 font-roboto"
              >
                Committee Members
              </Link>
              <Link
                href="/speakers"
                className="block text-white hover:text-light-accent transition-colors duration-200 font-roboto"
              >
                Invited Speakers
              </Link>
              <Link
                href="/registration"
                className="block text-white hover:text-light-accent transition-colors duration-200 font-roboto"
              >
                Registration
              </Link>
              <Link
                href="/schedule"
                className="block text-white hover:text-light-accent transition-colors duration-200 font-roboto"
              >
                Schedule
              </Link>
            </div>
          </div>

          {/* About & External Links */}
          <div>
            <h3 className="text-xl font-sansation font-bold text-brand-primary mb-4">About</h3>
            <p className="text-gray-300 font-roboto leading-relaxed mb-4 text-sm">
              An international chemistry conference bringing together researchers, academics, and industry professionals
              to share cutting-edge research and innovations in chemistry.
            </p>
            <div className="space-y-2">
              <a
                href="https://iith.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-white hover:text-light-accent transition-colors duration-200 font-roboto text-sm"
              >
                <span>IIT Hyderabad</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://chemistry.iith.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-white hover:text-light-accent transition-colors duration-200 font-roboto text-sm"
              >
                <span>Department of Chemistry</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 font-roboto text-sm text-center md:text-left">
              © 2025 Chemspirit. All rights reserved. | Department of Chemistry, IIT Hyderabad
            </p>
            <p className="text-gray-400 font-roboto text-xs text-center md:text-right">
              <Link href="#" className="hover:text-light-accent transition-colors duration-200">
                Accessibility Statement
              </Link>
              {" | "}
              <Link href="#" className="hover:text-light-accent transition-colors duration-200">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
