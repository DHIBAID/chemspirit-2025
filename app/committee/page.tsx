import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";

interface CommitteeMember {
  name: string;
  designation: string;
  affiliation: string;
  image?: string;
}

const patrons: CommitteeMember[] = [
  {
    name: "Prof. B.S. Murty",
    designation: "Chief Patron",
    affiliation: "Director, IIT Hyderabad",
    image: "/2027/c1.webp",
  },
  {
    name: "Prof. Surendra Kumar Martha",
    designation: "Patron",
    affiliation: "HOD, Chemistry, IIT Hyderabad",
    image: "/2027/c2.webp",
  },
];

const convenor: CommitteeMember[] = [
  {
    name: "Dr. Abhijit Sau",
    designation: "Department of Chemistry",
    affiliation: "IIT Hyderabad",
    image: "/2027/c3.webp",
  },
  {
    name: "Dr. Anup Bhunia",
    designation: "Department of Chemistry",
    affiliation: "IIT Hyderabad",
    image: "/2027/c4.webp",
  },
  {
    name: "Dr. Kishore Natte",
    designation: "Department of Chemistry",
    affiliation: "IIT Hyderabad",
    image: "/2027/c5.webp",
  },
];

const organisingCommittee: CommitteeMember[] = [
  {
    name: "Prof. C Malla Reddy",
    designation: "Member",
    affiliation: "Department of Chemistry, IIT Hyderabad",
  },
  {
    name: "Dr. Krishna Gavvala",
    designation: "Member",
    affiliation: "Department of Chemistry, IIT Hyderabad",
  },
  {
    name: "Dr. Koyel Banerjee Ghosh",
    designation: "Member",
    affiliation: "Department of Chemistry, IIT Hyderabad",
  },
  {
    name: "Dr. Debasish Koner",
    designation: "Member",
    affiliation: "Department of Chemistry, IIT Hyderabad",
  },
  {
    name: "Dr. Abhijit Sau",
    designation: "Member",
    affiliation: "Department of Chemistry, IIT Hyderabad",
  },
  {
    name: "Dr. Kishore Natte",
    designation: "Member",
    affiliation: "Department of Chemistry, IIT Hyderabad",
  },
  {
    name: "Dr. Anup Bhunia",
    designation: "Member",
    affiliation: "Department of Chemistry, IIT Hyderabad",
  },
  {
    name: "Dr. Priyadarshi Chakraborty",
    designation: "Member",
    affiliation: "Department of Chemistry, IIT Hyderabad",
  },
  {
    name: "Dr. Tarali Devi",
    designation: "Member",
    affiliation: "Department of Chemistry, IIT Hyderabad",
  },
];

const scientificAdvisory: CommitteeMember[] = [
  {
    name: "Prof. M. Carmen Galan",
    designation: "Professor",
    affiliation: "University of Bristol, UK",
  },
  {
    name: "Prof. Buddhadeb Chattopadhyay",
    designation: "Professor",
    affiliation:
      "Indian Institutes of Science Education and Research Pune, India",
  },
  {
    name: "Prof. Akkattu Biju",
    designation: "Professor",
    affiliation: "Indian Institute of Science, Bangalore, India",
  },
  {
    name: "Prof Sebastian Wohlrab",
    designation: "Professor",
    affiliation: "Leibniz Institute for Catalysis, Rostock, Germany",
  },
  {
    name: "Prof Takato Mitsudome",
    designation: "Professor",
    affiliation: "Graduate School of Engineering Science at Osaka University, Japan",
  },
  {
    name: "Prof. Alexei V. Demchenko",
    designation: "Professor",
    affiliation: "Saint Louis University, USA",
  },
  {
    name: "Prof. Debabrata Maiti",
    designation: "Professor",
    affiliation: "Indian Institute of Technology Bombay, India",
  },
  {
    name: "Prof. Matthias Beller",
    designation: "Professor",
    affiliation: "Leibniz Institute for Catalysis, Germany",
  },
  {
    name: "Prof. Nitin Patil",
    designation: "Professor",
    affiliation: "Indian Institute of Science and Research Bhopal, India",
  },
];

function CommitteeSection({
  title,
  members,
}: {
  title: string;
  members: CommitteeMember[];
}) {
  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
          {title}
        </h2>
        <div className="w-24 h-1 bg-brand-primary mx-auto"></div>
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        {members.map((member, index) => (
          <Card
            key={index}
            className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 w-80"
          >
            <CardContent className="p-6 text-center">
              <div className="mb-4">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={`${member.name} profile`}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-light-accent"
                  />
                ) : (
                  <></>
                )}
              </div>
              <h3 className="text-lg font-sansation font-bold text-dark-primary mb-2">
                {member.name}
              </h3>
              <p className="text-sm font-roboto font-semibold text-brand-primary mb-2">
                {member.designation}
              </p>
              <p className="text-sm font-roboto text-gray-600 leading-relaxed">
                {member.affiliation}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default function CommitteePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-dark-primary to-[#198cc4] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-sansation font-bold mb-4">
            Committee Members
          </h1>
          <p className="text-xl font-roboto opacity-90 max-w-3xl mx-auto">
            Meet the dedicated team behind ChemSpirit 2025
          </p>
        </div>
      </section>

      {/* Committee Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <CommitteeSection title="Patrons" members={patrons} />
        <CommitteeSection title="Convenor" members={convenor} />
        <CommitteeSection
          title="Organising Committee"
          members={organisingCommittee}
        />
        <CommitteeSection
          title="Scientific Advisory Committee"
          members={scientificAdvisory}
        />
      </div>

      <Footer />
    </div>
  );
}
