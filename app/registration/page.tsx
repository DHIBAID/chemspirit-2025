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
        <div className="bg-brand-primary text-white p-6 rounded-lg mb-12 text-center">
          <h2 className="text-2xl font-sansation font-bold mb-2">
            Registration and Abstract Submission Open
          </h2>
          <p className="text-lg font-roboto mb-2">
            Join ChemSpirit 2025: Open to all students, faculty members, and
            industry persons.
          </p>
            <p className="text-lg font-roboto font-bold">
            All participants must complete the registration process. <br />
            Last Date for Registration and Abstract Submission:
            <span className="line-through text-red"> October 17, 2025 </span>
            October 31, 2025
            </p>
        </div>

        {/* Registration Categories */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary">
              Registration Categories
            </h2>
            <p className="mb-4">*All costs are exclusive of GST.<br />Registration fees is not refundable.</p>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow w-full max-w-xs">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-lg font-sansation text-dark-primary">
                  Faculty/Scientists
                </CardTitle>
                <Badge className="bg-brand-primary text-white mx-auto">
                  Professional
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-sansation font-bold text-brand-primary mb-2">
                  ₹ 10,000
                </div>
                <p className="text-sm font-roboto text-gray-600 mb-2">
                  Without accommodation
                </p>
                <div className="text-2xl font-sansation font-bold text-brand-primary mb-2">
                  ₹ 15,000
                </div>
                <p className="text-sm font-roboto text-gray-600 mb-4">
                  With accommodation
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow w-full max-w-xs">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-lg font-sansation text-dark-primary">
                  Students
                </CardTitle>
                <Badge className="bg-light-accent text-white mx-auto">
                  Student
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-sansation font-bold text-brand-primary mb-2">
                  ₹ 2,000
                </div>
                <p className="text-sm font-roboto text-gray-600 mb-4">
                  Without accommodation
                </p>
                <div className="text-2xl font-sansation font-bold text-brand-primary mb-2">
                  ₹ 5,000
                </div>
                <p className="text-sm font-roboto text-gray-600 mb-2">
                  With accommodation
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow w-full max-w-xs">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-lg font-sansation text-dark-primary">
                  Industry Persons
                </CardTitle>
                <Badge className="bg-brand-primary text-white mx-auto">
                  Professional
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-sansation font-bold text-brand-primary mb-2">
                  ₹ 15,000
                </div>
                <p className="text-sm font-roboto text-gray-600 mb-2">
                  Without accommodation
                </p>
                <div className="text-2xl font-sansation font-bold text-brand-primary mb-2">
                  ₹ 20,000
                </div>
                <p className="text-sm font-roboto text-gray-600 mb-4">
                  With accommodation
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow w-full max-w-xs">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-lg font-sansation text-dark-primary">
                  International Guests
                </CardTitle>
                <Badge className="bg-gray-600 text-white mx-auto">Global</Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-sansation font-bold text-brand-primary mb-2">
                  $500 (USD)
                </div>
                <p className="text-sm font-roboto text-gray-600 mb-4">
                  With accommodation
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow w-full max-w-xs">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-lg font-sansation text-dark-primary">
                  Conference Dinner
                </CardTitle>
                <Badge className="bg-brand-primary text-white mx-auto">
                  Add-on
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-sansation font-bold text-brand-primary mb-2">
                  ₹ 2,500
                </div>
                <p className="text-sm font-roboto text-gray-600 mb-4">
                  Per person
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow w-full max-w-xs">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-lg font-sansation text-dark-primary">
                  Accompanying Persons
                </CardTitle>
                <Badge className="bg-light-accent text-white mx-auto">
                  Add-on
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-sansation font-bold text-brand-primary mb-2">
                  ₹ 8,000
                </div>
                <p className="text-sm font-roboto text-gray-600 mb-4">
                  Includes meals and conference access
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Registration Process */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              How to Register
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-sansation font-bold text-white">
                    1
                  </span>
                </div>
                <h3 className="text-lg font-sansation font-bold text-dark-primary mb-2">
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSe0RGyFJHX0_5rsJhcYEj-mmpmusSEiu8bllMUuRJ-H3sgw3g/viewform?usp=dialog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-primary transition-colors underline inline-flex items-center gap-1"
                  >
                    Fill Registration Form
                    <Link className="w-4 h-4 text-brand-primary" />
                  </a>
                </h3>
                <p className="font-roboto text-gray-700">
                  Complete the online registration form with your details
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-light-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-sansation font-bold text-white">
                    2
                  </span>
                </div>
                <h3 className="text-lg font-sansation font-bold text-dark-primary mb-2">
                  Make Payment
                </h3>
                <p className="font-roboto text-gray-700">
                  Pay the registration fee through secure online payment. <br />
                  <span className="block h-2"></span>
                  <a
                    href="https://payments.billdesk.com/bdcollect/bd/iitof/17682"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-primary transition-colors underline inline-flex items-center gap-1"
                  >
                    Indian participant payment link
                    <Link className="w-4 h-4 text-brand-primary" />
                  </a>
                  <br />
                  <span className="block h-1"></span>
                  <a
                    href="https://payments.iith.ac.in/chemspirit25"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-primary transition-colors underline inline-flex items-center gap-1"
                  >
                    Foreign participant payment link
                    <Link className="w-4 h-4 text-brand-primary" />
                  </a>
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#198cc4] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-sansation font-bold text-white">
                    3
                  </span>
                </div>
                <h3 className="text-lg font-sansation font-bold text-dark-primary mb-2">
                  Receive Confirmation
                </h3>
                <p className="font-roboto text-gray-700">
                  Get confirmation email with conference details
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Registration Queries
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
      </div>

      <Footer />
    </div>
  );
}
