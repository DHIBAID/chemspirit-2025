import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Plane,
  Train,
  Car,
  CarIcon,
  CarTaxiFrontIcon,
  CarFront,
} from "lucide-react";
import { Analytics } from "@vercel/analytics/next";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#35aea5] to-[#85BD58] text-white py-20 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="responsive-text-3xl md:text-5xl font-sansation font-bold mb-6 animate-slide-up leading-tight text-white">
            Current & Future Trends in Chemical Sciences
          </h1>
          <h2 className="responsive-text-4xl md:text-6xl font-sansation font-bold mb-6 animate-slide-up text-[#198cc4]">
            2025
          </h2>
          <p className="responsive-text-xl md:text-3xl font-roboto mb-4 animate-slide-up text-white">
            17 - 19 November
          </p>
          <p className="responsive-text-lg md:text-2xl font-roboto mb-8 animate-slide-up text-[#f8f8f8]">
            IIT Hyderabad
          </p>
          <Button
            size="lg"
            className="bg-[#35aea5] text-[#f8f8f8] hover:bg-[#85BD58] font-roboto font-semibold px-8 py-3 animate-scale-in hover:scale-105 transition-transform duration-200"
          >
            Register Now
          </Button>
        </div>
      </section>
      {/* About the Conference */}
      <section className="py-16 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="responsive-text-3xl font-sansation font-bold text-dark-primary mb-4">
              About the Conference
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <p className="responsive-text-base font-roboto text-gray-700 leading-relaxed mb-6">
                The Conference on Current and Future Trends in Chemical
                Synthesis 2025 is a prestigious forum for researchers and
                scientists from different parts of the world to highlight the
                pivotal role of synthetic chemistry in the near future.
              </p>
              <p className="responsive-text-base font-roboto text-gray-700 leading-relaxed mb-6">
                It provides a dynamic platform for sharing state-of-the-art
                research, breakthrough innovations, and real-world applications
                of chemistry. The primary objective is to offer young
                researchers meaningful exposure to the vast and evolving field
                of chemical synthesis through insightful lectures by
                distinguished experts from India and abroad. This event aims to foster scientific
                exchange and inspire innovative approaches toward recent trends in chemical research.

              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div className="responsive-text-xl font-sansation font-bold text-brand-primary">
                    250+
                  </div>
                  <div className="text-sm font-roboto text-gray-600">
                    Participants
                  </div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div className="responsive-text-xl font-sansation font-bold text-brand-primary">
                    40+
                  </div>
                  <div className="text-sm font-roboto text-gray-600">
                    Speakers
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg animate-scale-in hover:shadow-xl transition-shadow duration-300">
              <h3 className="responsive-text-lg font-sansation font-bold text-dark-primary mb-4">
                Key Thematic Areas
              </h3>
              <ul className="space-y-3 font-roboto text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Emerging trends and recent advancements in chemical
                    synthesis
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Homogeneous and heterogeneous redox catalysis</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Carbohydrate chemistry and chemical biology</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Mechanistic studies in chemical science</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Green House gas activation</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Green Synthesis</span>
                </li>
                {/* <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-brand-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Scientific exchange and innovative approaches in chemical
                    research
                  </span>
                </li> */}
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* About Department of Chemistry */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4 space-x-8">
              <img
                src="/iithlogo.webp"
                width={64}
                height={64}
                alt="IITH Logo"
                className="relative top-[-4px]"
              />
              <h2 className="text-4xl font-sansation font-bold text-dark-primary">
                Department of Chemistry
              </h2>
            </div>
            {/* spacer */}
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed mb-6">
                The Department has been active since the inception of IITH,
                offering both theoretical and laboratory-based undergraduate
                programs from day one. It holds the distinction of launching the
                first postgraduate program in science at IITH—a two-year M.Sc.
                Chemistry degree, which commenced in 2010.
              </p>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed mb-6">
                In 2021, the Department further expanded its academic offerings
                by introducing a 4-year B.Tech program in Industrial Chemistry.
                Cutting-edge laboratories for undergraduate, postgraduate, and
                research work have also been established.
              </p>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed">
                Our mission is to cultivate highly skilled and knowledgeable
                graduates, well-prepared for careers in academia, industry, and
                government sectors.
              </p>
            </div>
            <div>
              <img
                src="/chemistrydept.webp"
                alt="Department of Chemistry"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Stats Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-sansation font-bold text-brand-primary mb-2">
                  2010
                </div>
                <div className="text-sm font-roboto text-gray-600">
                  First M.Sc. Program
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-sansation font-bold text-brand-primary mb-2">
                  2021
                </div>
                <div className="text-sm font-roboto text-gray-600">
                  B.Tech Industrial Chemistry
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-sansation font-bold text-brand-primary mb-2">
                  25+
                </div>
                <div className="text-sm font-roboto text-gray-600">
                  Faculty Members
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* About IIT Hyderabad */}
      <section className="py-16 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-sansation font-bold text-dark-primary mb-4">
              About IIT Hyderabad
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>

          {/* First Grid - Text and Campus Video */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed mb-6">
                The Indian Institute of Technology Hyderabad (IITH), established
                in 2008, is a leading institution in science and technology.
                Consistently ranked among the top 10 engineering institutes in
                India by the National Institutional Ranking Framework (NIRF),
                IITH has become one of the most prestigious and sought-after
                destinations for science and technology education in the
                country.
              </p>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed">
                IITH offers a wide range of undergraduate programs spanning
                traditional engineering fields, applied sciences, design, and
                several emerging interdisciplinary domains. The academic
                structure is highly flexible, allowing students to explore
                diverse areas of interest and even pursue a minor or a double
                major outside their primary discipline.
              </p>
            </div>
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/h7DYfhr7cVw"
                  title="IIT Hyderabad Campus"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Second Grid - Campus Image and Text */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="lg:order-1">
              <img
                src="/campus1.webp"
                alt="IIT Hyderabad Campus"
                className="w-full h-80 object-cover rounded-lg shadow-lg object-[1%_25%]"
              />
            </div>
            <div className="lg:order-2">
              <p className="text-lg font-roboto text-gray-700 leading-relaxed mb-6">
                At its core, IITH is built on a strong foundation of research
                and innovation. The institute fosters a vibrant research
                environment, reflected in its impressive output of patents and
                scholarly publications each year.
              </p>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed">
                IITH maintains strong global partnerships with top academic
                institutions. Notably, IITH shares a close and unique
                partnership with Japanese universities and industries, extending
                beyond research to architectural collaboration.
              </p>
            </div>
          </div>

          {/* Third Grid - Text and Campus Image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed mb-6">
                Several landmark structures on campus proudly showcase Japanese
                design aesthetics, creating a unique blend of modern
                architecture and cultural heritage that enhances the learning
                environment.
              </p>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed">
                IITH offers a distinctive educational ecosystem characterized by
                interactive learning, academic flexibility, and groundbreaking
                research that empowers students to achieve their aspirations.
              </p>
            </div>
            <div>
              <img
                src="/campus2.webp"
                alt="IIT Hyderabad Architecture"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Fourth Grid - Campus Image and Statistics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-1">
              <img
                src="/campus3.webp"
                alt="IIT Hyderabad Facilities"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="lg:order-2">
              <p className="text-lg font-roboto text-gray-700 leading-relaxed mb-6">
                The campus features state-of-the-art facilities, modern
                laboratories, and collaborative spaces that support both
                academic excellence and innovation. Industry engagement and
                entrepreneurial support create a dynamic environment for
                learning and growth.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <div className="text-2xl font-sansation font-bold text-brand-primary">
                    2008
                  </div>
                  <div className="text-sm font-roboto text-gray-600">
                    Established
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <div className="text-2xl font-sansation font-bold text-brand-primary">
                    Top 10
                  </div>
                  <div className="text-sm font-roboto text-gray-600">
                    NIRF Ranking
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <div className="text-2xl font-sansation font-bold text-brand-primary">
                    15+
                  </div>
                  <div className="text-sm font-roboto text-gray-600">
                    Departments
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <div className="text-2xl font-sansation font-bold text-brand-primary">
                    Global
                  </div>
                  <div className="text-sm font-roboto text-gray-600">
                    Partnerships
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Conference Venue */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-sansation font-bold text-dark-primary mb-4">
              Conference Venue
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-sansation font-bold text-dark-primary mb-4">
                Convention Center, IIT Hyderabad
              </h3>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed mb-6">
                The conference will be held at the state-of-the-art Convention
                Center located within the IIT Hyderabad campus. This venue is
                equipped with modern auditoriums, conference halls, and
                facilities that provide an ideal setting for academic
                discussions and networking.
              </p>
              <p className="text-lg font-roboto text-gray-700 leading-relaxed mb-6">
                The Convention Center provides an ideal environment for
                presenting complex chemical research, fostering collaboration,
                and facilitating engaging discussions among participants.
              </p>
              <div className="flex items-center space-x-3 text-gray-600">
                <MapPin className="w-5 h-5 text-brand-primary" />
                <span className="font-roboto">
                  Convention Center, IIT Hyderabad, Kandi, Sangareddy - 502285,
                  Telangana, India
                </span>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/bai_W_70jZg"
                  title="IIT Hyderabad Campus Tour"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="p-4 bg-white">
                <h4 className="font-sansation font-bold text-dark-primary">
                  Campus Virtual Tour
                </h4>
                <p className="text-sm font-roboto text-gray-600 mt-1">
                  Take a virtual tour of our beautiful campus and conference
                  facilities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* How to Reach */}
      <section className="py-16 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-sansation font-bold text-dark-primary mb-4">
              How to Reach IIT Hyderabad
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* By Air */}
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-brand-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plane className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-sansation font-bold text-dark-primary mb-4">
                  By Air
                </h2>
                <p className="text-sm font-roboto text-gray-700 leading-relaxed mb-4 text-center">
                  RGIA, Hyderabad is the nearest airport, approximately 64 km
                  from the campus.
                </p>
                <ul className="text-xs font-roboto text-gray-600 space-y-2 text-left">
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>
                      Get on ORR in Gandiguda from Airport Approach Road
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>
                      Follow ORR to Muthangi, Hyderabad. Take exit 3 from ORR
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>
                      Drive to Mumbai Hwy/NH 9 for 15 km, you will find the sign
                      board of IITH on the right side
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* By Train */}
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-light-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Train className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-sansation font-bold text-dark-primary mb-4">
                  By Train
                </h3>
                <p className="text-sm font-roboto text-gray-700 leading-relaxed mb-4 text-center">
                  SC Junction is the nearest railway station, approximately 50
                  km from the campus.
                </p>
                <ul className="text-xs font-roboto text-gray-600 space-y-2 text-left">
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>
                      Take SD Road to Mahatma Gandhi Rd/NH 7 in Hyderabad
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>Follow NH 7 to Old Airport Rd in New Bowenpally</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>Continue on Old Airport Rd to Bhavani Nagar</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>
                      Drive to Mumbai Hwy/NH 65, you will find the sign board of
                      IITH on the right side
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* By Road */}
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#35aea5] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CarFront className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-sansation font-bold text-dark-primary mb-4">
                  By Road
                </h3>
                <p className="text-sm font-roboto text-gray-700 leading-relaxed mb-4 text-center">
                  From Mahatma Gandhi Bus Station, approximately 54 km from the
                  campus.
                </p>
                <ul className="text-xs font-roboto text-gray-600 space-y-2 text-left">
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>Head north towards Mumbai Hwy/NH 65</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>Get via Kukatpally, Patancheruvu</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>Follow ORR to Mumbai Hwy/NH 65</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>
                      Drive to Mumbai Hwy/NH 65 for 15 km, you will find the
                      sign board of IITH on the right side
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Metro Route */}
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#198cc4] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Train className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-sansation font-bold text-dark-primary mb-4">
                  Metro Route
                </h3>
                <p className="text-sm font-roboto text-gray-700 leading-relaxed mb-4 text-center">
                  Secunderabad-East Metro station about 600 meters from the SC
                  Junction station.
                </p>
                <ul className="text-xs font-roboto text-gray-600 space-y-3 text-left">
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>
                      Take a ticket to Miyapur Station. You need to change
                      metros to reach Miyapur Station.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>Board a metro and get down in Ameerpet Station.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>Board a metro towards Miyapur Station.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>
                      Take a bus from Miyapur Bus-stop to Patancheru Bus
                      Station.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium text-brand-primary mr-2">
                      •
                    </span>
                    <span>
                      Take a bus to Sangareddy Town and you will find the sign
                      board of IITH on the right side.
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <ScrollToTop />
      <Footer />
      <Analytics />
    </div>
  );
}
