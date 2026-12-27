import {
  Heart,
  ShieldCheck,
  Users,
  Lightbulb,
} from "lucide-react";

const coreValues = [
  {
    title: "Integrity",
    description:
      "We believe in transparency, honesty and building trust between jobseekers and organizations.",
    icon: ShieldCheck,
  },
  {
    title: "Inclusivity",
    description:
      "We create equal opportunities for individuals from diverse backgrounds and communities.",
    icon: Users,
  },
  {
    title: "Social Impact",
    description:
      "We connect passionate individuals with meaningful work that creates positive social change.",
    icon: Heart,
  },
  {
    title: "Innovation",
    description:
      "We use technology to simplify recruitment and strengthen the social development sector.",
    icon: Lightbulb,
  },
];

const advisors = [
  {
    name: "Advisory Member 01",
    role: "Social Development Expert",
    initials: "AM",
  },
  {
    name: "Advisory Member 02",
    role: "NGO Management Specialist",
    initials: "AM",
  },
  {
    name: "Advisory Member 03",
    role: "Community Development Expert",
    initials: "AM",
  },
];

const About = () => {
  return (
    <div className="bg-white">

      {/* Mission Statement */}
      <section className="bg-green-50 py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-green-700 font-semibold uppercase tracking-widest text-sm">
            About HireNGO
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
            Connecting Talent with
            <span className="text-green-700">
              {" "}Purpose
            </span>
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed mt-8 max-w-3xl mx-auto">
            HireNGO is a dedicated recruitment platform
            designed to connect talented individuals with
            NGOs, non-profit organizations, CSR foundations
            and social enterprises.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mt-4 max-w-3xl mx-auto">
            Our mission is to bridge the talent gap in the
            social development sector by making meaningful
            career opportunities accessible to everyone.
          </p>

        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Core Values
            </h2>

            <p className="text-gray-600 mt-4">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {coreValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={index}
                  className="p-8 bg-green-50 rounded-2xl text-center hover:shadow-lg transition"
                >
                  <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center">
                    <Icon
                      size={30}
                      className="text-green-700"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mt-6">
                    {value.title}
                  </h3>

                  <p className="text-gray-600 mt-3 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Advisory Board */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Advisory Board
            </h2>

            <p className="text-gray-600 mt-4">
              Guided by experience, driven by social impact.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {advisors.map((advisor, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-3xl font-bold text-green-700">
                    {advisor.initials}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mt-6">
                  {advisor.name}
                </h3>

                <p className="text-green-700 font-medium mt-2">
                  {advisor.role}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
