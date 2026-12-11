import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Users, Coffee, Utensils, File } from "lucide-react";

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-light-accent to-[#198cc4] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-sansation font-bold mb-4">
            Conference Schedule
          </h1>
          <p className="text-xl font-roboto opacity-90 max-w-3xl mx-auto">
            Detailed program schedule will be updated soon
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Schedule Notice */}
        {/* <div className="bg-brand-primary text-white p-6 rounded-lg mb-12 text-center">
          <h2 className="text-2xl font-sansation font-bold mb-2">
            Conference Schedule
          </h2>
          <a
            href="/schedule_compressed.pdf"
            download
            className="inline-block mt-4 mb-2 px-6 py-2 bg-light-accent text-dark-primary font-sansation font-bold rounded hover:bg-dark-primary hover:text-white transition"
          >
            Download Schedule
          </a>
          <p className="text-lg font-roboto">
            <iframe
              src="/schedule.pdf"
              className="w-full h-[600px] border-0"
              title="Conference Schedule"
            ></iframe>
          </p>
        </div> */}

        {/* Venue Information */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Venue Information
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="bg-dark-primary text-white p-8 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-sansation font-bold text-brand-primary mb-4">
                  Conference Halls
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-light-accent" />
                    <span className="font-roboto">
                      Invited Lectures
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-light-accent" />
                    <span className="font-roboto">
                      Conference Hall A - Technical Sessions
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-light-accent" />
                    <span className="font-roboto">
                      Conference Hall B - Parallel Sessions
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-light-accent" />
                    <span className="font-roboto">
                      Exhibition Hall - Poster Sessions
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-sansation font-bold text-brand-primary mb-4">
                  Facilities
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-light-accent rounded-full"></div>
                    <span className="font-roboto">
                      High-speed WiFi throughout venue
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-light-accent rounded-full"></div>
                    <span className="font-roboto">
                      Audio-visual equipment in all halls
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-light-accent rounded-full"></div>
                    <span className="font-roboto">
                      Catering services and refreshment areas
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-light-accent rounded-full"></div>
                    <span className="font-roboto">
                      Parking facilities available
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
