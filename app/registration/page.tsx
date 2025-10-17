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
        <div className="bg-gradient-to-br from-brand-primary to-[#6fa547] text-white p-8 rounded-2xl mb-12 text-center shadow-2xl border-2 border-white/20">
          <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-4">
            <span className="text-sm font-roboto font-semibold uppercase tracking-wider">Important Notice</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-sansation font-bold mb-4 leading-tight">
            Registration and Abstract Submission Open
          </h2>
          <p className="text-lg md:text-xl font-roboto mb-4 opacity-95 max-w-3xl mx-auto">
            Join ChemSpirit 2025: Open to all students, faculty members, and
            industry persons.
          </p>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/30 inline-block">
            <p className="text-lg md:text-xl font-roboto font-bold mb-3">
              All participants must complete the registration process.
            </p>
            <div className="text-base md:text-lg font-roboto">
              <p className="mb-2">Last Date for Registration and Abstract Submission:</p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <span className="line-through decoration-2 decoration-red-500/80 text-red-200 font-semibold px-3 py-1 bg-red-500/20 rounded-lg">October 17, 2025</span>
                <span className="text-2xl">→</span>
                <span className="font-bold text-yellow-300 text-xl px-4 py-2 bg-yellow-500/20 rounded-lg border-2 border-yellow-300/40 animate-pulse">October 31, 2025</span>
              </div>
            </div>
          </div>
        </div>

        {/* Registration Categories */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-brand-primary/10 to-light-accent/10 px-8 py-3 rounded-full mb-4">
              <h2 className="text-3xl md:text-4xl font-sansation font-bold text-dark-primary">
                Registration Categories
              </h2>
            </div>
            <p className="text-base font-roboto text-gray-600 mb-2 max-w-2xl mx-auto">
              <span className="inline-block bg-yellow-50 px-3 py-1 rounded-md border border-yellow-200">
                <strong className="text-yellow-800">*All costs are exclusive of GST.</strong>
              </span>
              <br />
              <span className="inline-block bg-red-50 px-3 py-1 rounded-md border border-red-200 mt-2">
                <strong className="text-red-800">Registration fees is not refundable.</strong>
              </span>
            </p>
            <div className="w-32 h-1.5 bg-gradient-to-r from-brand-primary to-light-accent mx-auto mb-8 rounded-full"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Card className="bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-300 w-full max-w-xs border-2 border-brand-primary/20 hover:border-brand-primary/40 hover:-translate-y-1">
              <CardHeader className="text-center pb-4 bg-gradient-to-br from-brand-primary/5 to-transparent">
                <CardTitle className="text-xl font-sansation text-dark-primary mb-2">
                  Faculty/Scientists
                </CardTitle>
                <Badge className="bg-gradient-to-r from-brand-primary to-[#6fa547] text-white mx-auto shadow-md">
                  Professional
                </Badge>
              </CardHeader>
              <CardContent className="text-center pt-6">
                <div className="bg-brand-primary/5 p-4 rounded-xl mb-3">
                  <div className="text-3xl font-sansation font-bold text-brand-primary mb-1">
                    ₹ 10,000
                  </div>
                  <p className="text-sm font-roboto text-gray-700 font-medium">
                    Without accommodation
                  </p>
                </div>
                <div className="bg-brand-primary/10 p-4 rounded-xl">
                  <div className="text-3xl font-sansation font-bold text-brand-primary mb-1">
                    ₹ 15,000
                  </div>
                  <p className="text-sm font-roboto text-gray-700 font-medium">
                    With accommodation
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-300 w-full max-w-xs border-2 border-light-accent/20 hover:border-light-accent/40 hover:-translate-y-1">
              <CardHeader className="text-center pb-4 bg-gradient-to-br from-light-accent/5 to-transparent">
                <CardTitle className="text-xl font-sansation text-dark-primary mb-2">
                  Students
                </CardTitle>
                <Badge className="bg-gradient-to-r from-light-accent to-[#2a9d93] text-white mx-auto shadow-md">
                  Student
                </Badge>
              </CardHeader>
              <CardContent className="text-center pt-6">
                <div className="bg-light-accent/5 p-4 rounded-xl mb-3">
                  <div className="text-3xl font-sansation font-bold text-light-accent mb-1">
                    ₹ 2,000
                  </div>
                  <p className="text-sm font-roboto text-gray-700 font-medium">
                    Without accommodation
                  </p>
                </div>
                <div className="bg-light-accent/10 p-4 rounded-xl">
                  <div className="text-3xl font-sansation font-bold text-light-accent mb-1">
                    ₹ 5,000
                  </div>
                  <p className="text-sm font-roboto text-gray-700 font-medium">
                    With accommodation
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-300 w-full max-w-xs border-2 border-[#198cc4]/20 hover:border-[#198cc4]/40 hover:-translate-y-1">
              <CardHeader className="text-center pb-4 bg-gradient-to-br from-[#198cc4]/5 to-transparent">
                <CardTitle className="text-xl font-sansation text-dark-primary mb-2">
                  Industry Persons
                </CardTitle>
                <Badge className="bg-gradient-to-r from-[#198cc4] to-[#1576a8] text-white mx-auto shadow-md">
                  Professional
                </Badge>
              </CardHeader>
              <CardContent className="text-center pt-6">
                <div className="bg-[#198cc4]/5 p-4 rounded-xl mb-3">
                  <div className="text-3xl font-sansation font-bold text-[#198cc4] mb-1">
                    ₹ 15,000
                  </div>
                  <p className="text-sm font-roboto text-gray-700 font-medium">
                    Without accommodation
                  </p>
                </div>
                <div className="bg-[#198cc4]/10 p-4 rounded-xl">
                  <div className="text-3xl font-sansation font-bold text-[#198cc4] mb-1">
                    ₹ 20,000
                  </div>
                  <p className="text-sm font-roboto text-gray-700 font-medium">
                    With accommodation
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-300 w-full max-w-xs border-2 border-purple-300/30 hover:border-purple-400/50 hover:-translate-y-1">
              <CardHeader className="text-center pb-4 bg-gradient-to-br from-purple-50 to-transparent">
                <CardTitle className="text-xl font-sansation text-dark-primary mb-2">
                  International Guests
                </CardTitle>
                <Badge className="bg-gradient-to-r from-purple-600 to-purple-800 text-white mx-auto shadow-md">Global</Badge>
              </CardHeader>
              <CardContent className="text-center pt-6">
                <div className="bg-purple-50 p-4 rounded-xl">
                  <div className="text-3xl font-sansation font-bold text-purple-700 mb-1">
                    $500 (USD)
                  </div>
                  <p className="text-sm font-roboto text-gray-700 font-medium">
                    With accommodation
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-300 w-full max-w-xs border-2 border-orange-300/30 hover:border-orange-400/50 hover:-translate-y-1">
              <CardHeader className="text-center pb-4 bg-gradient-to-br from-orange-50 to-transparent">
                <CardTitle className="text-xl font-sansation text-dark-primary mb-2">
                  Conference Dinner
                </CardTitle>
                <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white mx-auto shadow-md">
                  Add-on
                </Badge>
              </CardHeader>
              <CardContent className="text-center pt-6">
                <div className="bg-orange-50 p-4 rounded-xl">
                  <div className="text-3xl font-sansation font-bold text-orange-600 mb-1">
                    ₹ 2,500
                  </div>
                  <p className="text-sm font-roboto text-gray-700 font-medium">
                    Per person
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-300 w-full max-w-xs border-2 border-teal-300/30 hover:border-teal-400/50 hover:-translate-y-1">
              <CardHeader className="text-center pb-4 bg-gradient-to-br from-teal-50 to-transparent">
                <CardTitle className="text-xl font-sansation text-dark-primary mb-2">
                  Accompanying Persons
                </CardTitle>
                <Badge className="bg-gradient-to-r from-teal-500 to-teal-600 text-white mx-auto shadow-md">
                  Add-on
                </Badge>
              </CardHeader>
              <CardContent className="text-center pt-6">
                <div className="bg-teal-50 p-4 rounded-xl">
                  <div className="text-3xl font-sansation font-bold text-teal-600 mb-1">
                    ₹ 8,000
                  </div>
                  <p className="text-sm font-roboto text-gray-700 font-medium">
                    Includes meals and conference access
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Registration Process */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-brand-primary/10 to-light-accent/10 px-8 py-3 rounded-full mb-4">
              <h2 className="text-3xl md:text-4xl font-sansation font-bold text-dark-primary">
                How to Register
              </h2>
            </div>
            <div className="w-32 h-1.5 bg-gradient-to-r from-brand-primary to-light-accent mx-auto mb-8 rounded-full"></div>
          </div>
          <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-2xl border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="relative inline-block mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-brand-primary to-[#6fa547] rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <span className="text-3xl font-sansation font-bold text-white">
                      1
                    </span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-xl font-sansation font-bold text-dark-primary mb-3">
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSe0RGyFJHX0_5rsJhcYEj-mmpmusSEiu8bllMUuRJ-H3sgw3g/viewform?usp=dialog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-primary transition-colors underline decoration-2 underline-offset-4 inline-flex items-center gap-2 group-hover:gap-3 duration-300"
                  >
                    Fill Registration Form
                    <Link className="w-5 h-5 text-brand-primary" />
                  </a>
                </h3>
                <p className="font-roboto text-gray-700 leading-relaxed">
                  Complete the online registration form with your details
                </p>
              </div>
              <div className="text-center group">
                <div className="relative inline-block mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-light-accent to-[#2a9d93] rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <span className="text-3xl font-sansation font-bold text-white">
                      2
                    </span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-xl font-sansation font-bold text-dark-primary mb-3">
                  Make Payment
                </h3>
                <p className="font-roboto text-gray-700 mb-3 leading-relaxed">
                  Pay the registration fee through secure online payment.
                </p>
                <div className="space-y-2">
                  <a
                    href="https://payments.billdesk.com/bdcollect/bd/iitof/17682"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg text-sm font-medium"
                  >
                    Indian Participants
                    <Link className="w-4 h-4" />
                  </a>
                  <br />
                  <a
                    href="https://payments.iith.ac.in/chemspirit25"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg text-sm font-medium"
                  >
                    Foreign Participants
                    <Link className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="text-center group">
                <div className="relative inline-block mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#198cc4] to-[#1576a8] rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <span className="text-3xl font-sansation font-bold text-white">
                      3
                    </span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-400 rounded-full"></div>
                </div>
                <h3 className="text-xl font-sansation font-bold text-dark-primary mb-3">
                  Receive Confirmation
                </h3>
                <p className="font-roboto text-gray-700 leading-relaxed">
                  Get confirmation email with conference details
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section>
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-brand-primary/10 to-light-accent/10 px-8 py-3 rounded-full mb-4">
              <h2 className="text-3xl md:text-4xl font-sansation font-bold text-dark-primary">
                Registration Queries
              </h2>
            </div>
            <div className="w-32 h-1.5 bg-gradient-to-r from-brand-primary to-light-accent mx-auto mb-8 rounded-full"></div>
          </div>
          <div className="bg-gradient-to-br from-dark-primary to-[#2d2a45] text-white p-10 rounded-2xl shadow-2xl border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="group hover:scale-105 transition-transform duration-300">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 hover:border-light-accent/50 transition-colors">
                  <Mail className="w-10 h-10 text-light-accent mx-auto mb-4" />
                  <h3 className="text-xl font-sansation font-bold mb-3">Email</h3>
                  <a href="mailto:chem.spirit@chy.iith.ac.in" className="font-roboto hover:text-light-accent transition-colors">
                    chem.spirit@chy.iith.ac.in
                  </a>
                </div>
              </div>
              <div className="group hover:scale-105 transition-transform duration-300">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 hover:border-light-accent/50 transition-colors">
                  <Phone className="w-10 h-10 text-light-accent mx-auto mb-4" />
                  <h3 className="text-xl font-sansation font-bold mb-3">Phone</h3>
                  <a href="tel:+919876543210" className="font-roboto hover:text-light-accent transition-colors">
                    +91-98765 43210
                  </a>
                </div>
              </div>
              <div className="group hover:scale-105 transition-transform duration-300">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 hover:border-light-accent/50 transition-colors">
                  <MapPin className="w-10 h-10 text-light-accent mx-auto mb-4" />
                  <h3 className="text-xl font-sansation font-bold mb-3">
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
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
