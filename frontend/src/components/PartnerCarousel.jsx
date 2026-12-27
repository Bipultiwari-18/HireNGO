const partners = [
  { name: "Green Earth", initials: "GE", color: "bg-green-700" },
  { name: "Hope Foundation", initials: "HF", color: "bg-blue-700" },
  { name: "Care India", initials: "CI", color: "bg-orange-600" },
  { name: "Save Nature", initials: "SN", color: "bg-emerald-700" },
  { name: "Helping Hands", initials: "HH", color: "bg-purple-700" },
  { name: "Bright Future", initials: "BF", color: "bg-rose-700" },
];

const PartnerCarousel = () => {
  const LogoItem = ({ partner }) => (
    <div className="partner-logo">
      <div className={`w-12 h-12 rounded-full ${partner.color} text-white flex items-center justify-center font-bold text-lg`}>
        {partner.initials}
      </div>

      <span className="text-gray-800 font-bold text-lg">
        {partner.name}
      </span>
    </div>
  );

  return (
    <section className="py-16 bg-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Our NGO Partners
        </h2>

        <p className="text-gray-500 mt-3 mb-10">
          Connecting with organizations that are creating
          meaningful change in society.
        </p>
      </div>

      <div className="marquee-container">
        <div className="marquee-track">

          {partners.map((partner, index) => (
            <LogoItem key={index} partner={partner} />
          ))}

          {partners.map((partner, index) => (
            <LogoItem key={`duplicate-${index}`} partner={partner} />
          ))}

        </div>
      </div>

    </section>
  );
};

export default PartnerCarousel;
