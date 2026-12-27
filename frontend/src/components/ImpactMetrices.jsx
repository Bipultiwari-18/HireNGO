
import { useEffect, useRef, useState } from "react";
import {
  Building2,
  BriefcaseBusiness,
  Users,
} from "lucide-react";

const metrics = [
  {
    id: 1,
    title: "NGOs Joined",
    value: 500,
    icon: Building2,
  },
  {
    id: 2,
    title: "Jobs Posted",
    value: 1200,
    icon: BriefcaseBusiness,
  },
  {
    id: 3,
    title: "Volunteers Placed",
    value: 3000,
    icon: Users,
  },
];

const ImpactMetrics = () => {
  const [counts, setCounts] = useState(
    metrics.map(() => 0)
  );

  const sectionRef = useRef(null);

  useEffect(() => {
    let intervals = [];

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          intervals.forEach(clearInterval);

          setCounts(metrics.map(() => 0));

          const duration = 2000;
          const intervalTime = 20;
          const steps = duration / intervalTime;

          intervals = metrics.map((metric, index) => {
            const increment = metric.value / steps;

            return setInterval(() => {
              setCounts((prev) =>
                prev.map((count, i) =>
                  i === index
                    ? Math.min(count + increment, metric.value)
                    : count
                )
              );
            }, intervalTime);
          });
        } else {
          intervals.forEach(clearInterval);
          intervals = [];
        }
      },
      {
        threshold: 0.3,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      intervals.forEach(clearInterval);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 px-6 bg-green-50"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Impact in Numbers
          </h2>

          <p className="text-gray-600 mt-4">
            Together, we are creating meaningful change.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {metrics.map((metric, index) => {
            const Icon = metric.icon;

            return (
              <div
                key={metric.id}
                className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-lg transition"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                  <Icon size={30} className="text-green-700" />
                </div>

                <h3 className="text-4xl font-bold text-green-700 mt-6">
                  {Math.floor(counts[index]).toLocaleString()}+
                </h3>

                <p className="text-gray-600 font-semibold mt-3">
                  {metric.title}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
