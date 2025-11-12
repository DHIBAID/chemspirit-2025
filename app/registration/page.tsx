import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  Users,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Link,
} from "lucide-react";

export default function RegistrationPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#198cc4] to-brand-primary text-[#]] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-sansation font-bold mb-4">
            Registration
          </h1>
          <p className="text-xl font-roboto opacity-90 max-w-3xl mx-auto">
            Join us at ChemSpirit 2025 - Register now to secure your place
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Registration Notice */}
        <div className="bg-red-600 text-white p-6 rounded-lg mb-12 text-center">
          <h2 className="text-2xl font-sansation font-bold mb-2">
            Registrations are Closed
          </h2>
          <p className="text-lg font-roboto mb-2">
            Thank you for your interest in ChemSpirit 2025. Unfortunately,
            registrations are no longer being accepted.
          </p>
        </div>

        {/* Registration Categories */}
        {/* Removed as registrations are closed */}

        {/* Registration Process */}
        {/* Removed as registrations are closed */}

        {/* Contact Information */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Contact Us
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="bg-dark-primary text-white p-8 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <Mail className="w-8 h-8 text-light-accent mx-auto mb-3" />
                <h3 className="text-lg font-sansation font-bold mb-2">Email</h3>
                <p className="font-roboto">chem.spirit@chy.iith.ac.in</p>
              </div>
              <div>
                <Phone className="w-8 h-8 text-light-accent mx-auto mb-3" />
                <h3 className="text-lg font-sansation font-bold mb-2">Phone</h3>
                <p className="font-roboto">+91-98765 43210</p>
              </div>
              <div>
                <MapPin className="w-8 h-8 text-light-accent mx-auto mb-3" />
                <h3 className="text-lg font-sansation font-bold mb-2">
                  Address
                </h3>
                <p className="font-roboto">
                  Department of Chemistry
                  <br />
                  IIT Hyderabad, Kandi
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Poster Information */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Poster Guidelines
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-4"></div>
          </div>
          <div className="bg-white px-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex flex-col md:flex-row gap-2 items-center justify-center">
              <div className="flex flex-col justify-center text-center md:text-left max-w-md">
                <h3 className="text-xl font-sansation font-bold text-dark-primary mb-4">
                  Poster Presentation Requirements
                </h3>
                <p className="font-roboto text-gray-700">
                  For poster presentations, the poster size should be A0 in
                  PowerPoint. The width is <strong>84.1 cm</strong> and the
                  height is <strong>118.9 cm</strong>.
                </p>
              </div>
              <div className="flex justify-center items-center flex-shrink-0">
                <svg width="280" height="380" viewBox="0 0 280 380">
                  {/* Poster rectangle */}
                  <rect
                    x="70"
                    y="70"
                    width="140"
                    height="198"
                    fill="#f8f9fa"
                    stroke="#198cc4"
                    strokeWidth="3"
                    strokeDasharray="8,8"
                  />

                  {/* Width dimension line */}
                  <line
                    x1="70"
                    y1="45"
                    x2="210"
                    y2="45"
                    stroke="#333"
                    strokeWidth="2"
                  />
                  <line
                    x1="70"
                    y1="35"
                    x2="70"
                    y2="55"
                    stroke="#333"
                    strokeWidth="2"
                  />
                  <line
                    x1="210"
                    y1="35"
                    x2="210"
                    y2="55"
                    stroke="#333"
                    strokeWidth="2"
                  />
                  <text
                    x="140"
                    y="32"
                    textAnchor="middle"
                    fontSize="14"
                    fill="#333"
                    fontFamily="Arial"
                    fontWeight="600"
                  >
                    84.1 cm
                  </text>

                  {/* Height dimension line */}
                  <line
                    x1="35"
                    y1="70"
                    x2="35"
                    y2="268"
                    stroke="#333"
                    strokeWidth="2"
                  />
                  <line
                    x1="25"
                    y1="70"
                    x2="45"
                    y2="70"
                    stroke="#333"
                    strokeWidth="2"
                  />
                  <line
                    x1="25"
                    y1="268"
                    x2="45"
                    y2="268"
                    stroke="#333"
                    strokeWidth="2"
                  />
                  <text
                    x="20"
                    y="175"
                    textAnchor="middle"
                    fontSize="14"
                    fill="#333"
                    fontFamily="Arial"
                    fontWeight="600"
                    transform="rotate(-90, 20, 175)"
                  >
                    118.9 cm
                  </text>

                  {/* A0 label */}
                  <text
                    x="140"
                    y="165"
                    textAnchor="middle"
                    fontSize="20"
                    fill="#198cc4"
                    fontFamily="Arial"
                    fontWeight="bold"
                  >
                    A0
                  </text>
                  <text
                    x="140"
                    y="185"
                    textAnchor="middle"
                    fontSize="14"
                    fill="#666"
                    fontFamily="Arial"
                    fontWeight="500"
                  >
                    Portrait
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
