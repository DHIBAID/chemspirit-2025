import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Users, Coffee, Utensils } from "lucide-react";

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
        <div className="bg-brand-primary text-white p-6 rounded-lg mb-12 text-center">
          <h2 className="text-2xl font-sansation font-bold mb-2">
            Schedule Coming Soon
          </h2>
          <p className="text-lg font-roboto">
            The detailed conference schedule with session timings and speaker
            information will be published shortly.
          </p>
        </div>

        {/* Conference Overview */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Conference Overview
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-light-bg shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-sansation font-bold text-white">
                    Day 1
                  </span>
                </div>
                <CardTitle className="text-xl font-sansation text-dark-primary">
                  Opening & Keynotes
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-roboto text-gray-700 mb-4">
                  Conference inauguration, welcome address, and keynote
                  presentations by distinguished speakers.
                </p>
                <div className="space-y-2">
                  <Badge className="bg-light-accent text-white">
                    Opening Ceremony
                  </Badge>
                  <Badge className="bg-[#198cc4] text-white">
                    Keynote Lectures
                  </Badge>
                  <Badge className="bg-gray-600 text-white">
                    Welcome Reception
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-light-bg shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-light-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-sansation font-bold text-white">
                    Day 2
                  </span>
                </div>
                <CardTitle className="text-xl font-sansation text-dark-primary">
                  Technical Sessions
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-roboto text-gray-700 mb-4">
                  Parallel technical sessions, oral presentations, and poster
                  sessions covering various chemistry domains.
                </p>
                <div className="space-y-2">
                  <Badge className="bg-brand-primary text-white">
                    Oral Presentations
                  </Badge>
                  <Badge className="bg-light-accent text-white">
                    Poster Sessions
                  </Badge>
                  <Badge className="bg-[#198cc4] text-white">
                    Panel Discussions
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-light-bg shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-[#198cc4] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-sansation font-bold text-white">
                    Day 3
                  </span>
                </div>
                <CardTitle className="text-xl font-sansation text-dark-primary">
                  Closing & Awards
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-roboto text-gray-700 mb-4">
                  Final technical sessions, award ceremony, and closing remarks
                  with future directions.
                </p>
                <div className="space-y-2">
                  <Badge className="bg-light-accent text-white">
                    Final Sessions
                  </Badge>
                  <Badge className="bg-brand-primary text-white">
                    Award Ceremony
                  </Badge>
                  <Badge className="bg-gray-600 text-white">
                    Closing Ceremony
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Tentative Timeline */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Tentative Daily Timeline
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="space-y-0">
              {[
                {
                  time: "09:00 - 09:30",
                  activity: "Registration & Welcome Coffee",
                  icon: Coffee,
                  color: "bg-light-accent",
                },
                {
                  time: "09:30 - 10:30",
                  activity: "Keynote Lecture",
                  icon: Users,
                  color: "bg-brand-primary",
                },
                {
                  time: "10:30 - 11:00",
                  activity: "Coffee Break",
                  icon: Coffee,
                  color: "bg-gray-500",
                },
                {
                  time: "11:00 - 12:30",
                  activity: "Technical Session I",
                  icon: Users,
                  color: "bg-[#198cc4]",
                },
                {
                  time: "12:30 - 13:30",
                  activity: "Lunch Break",
                  icon: Utensils,
                  color: "bg-light-accent",
                },
                {
                  time: "13:30 - 15:00",
                  activity: "Technical Session II",
                  icon: Users,
                  color: "bg-[#198cc4]",
                },
                {
                  time: "15:00 - 15:30",
                  activity: "Tea Break",
                  icon: Coffee,
                  color: "bg-gray-500",
                },
                {
                  time: "15:30 - 17:00",
                  activity: "Poster Session",
                  icon: Users,
                  color: "bg-brand-primary",
                },
                {
                  time: "17:00 - 17:30",
                  activity: "Panel Discussion",
                  icon: Users,
                  color: "bg-[#198cc4]",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 border-b border-gray-100 hover:bg-light-bg transition-colors"
                >
                  <div
                    className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center mr-4`}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="font-roboto font-semibold text-dark-primary">
                          {item.time}
                        </span>
                      </div>
                      <span className="font-roboto text-gray-700">
                        {item.activity}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="font-roboto">
                      TBD
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Session Tracks */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Session Tracks
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Organic Chemistry",
                topics: [
                  "Synthesis",
                  "Catalysis",
                  "Natural Products",
                  "Medicinal Chemistry",
                ],
              },
              {
                title: "Inorganic Chemistry",
                topics: [
                  "Coordination Chemistry",
                  "Materials",
                  "Bioinorganic",
                  "Solid State",
                ],
              },
              {
                title: "Physical Chemistry",
                topics: [
                  "Spectroscopy",
                  "Thermodynamics",
                  "Kinetics",
                  "Computational",
                ],
              },
              {
                title: "Analytical Chemistry",
                topics: [
                  "Instrumentation",
                  "Separation",
                  "Environmental",
                  "Forensic",
                ],
              },
              {
                title: "Materials Chemistry",
                topics: [
                  "Nanomaterials",
                  "Polymers",
                  "Energy Materials",
                  "Biomaterials",
                ],
              },
              {
                title: "Chemical Biology",
                topics: [
                  "Drug Discovery",
                  "Biochemistry",
                  "Molecular Biology",
                  "Proteomics",
                ],
              },
            ].map((track, index) => (
              <Card
                key={index}
                className="bg-white shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardHeader>
                  <CardTitle className="text-lg font-sansation text-dark-primary text-center">
                    {track.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {track.topics.map((topic, topicIndex) => (
                      <div
                        key={topicIndex}
                        className="flex items-center space-x-2"
                      >
                        <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
                        <span className="text-sm font-roboto text-gray-700">
                          {topic}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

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
                      Main Auditorium - Keynote Lectures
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
