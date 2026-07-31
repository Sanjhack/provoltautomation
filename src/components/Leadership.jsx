import { Award, CheckCircle2 } from "lucide-react";

// ==============================
// Replace these with your images
// ==============================
import nitinRaj from "../assets/images/leadership/nitin-raj.jpg";
import georgeRonald from "../assets/images/leadership/george-albart-ronald.jpg";

const directors = [
  {
    name: "Er. Nitin Raj",
    designation: "Director",
    qualification: "B.Tech Electrical Engineering",
    image: nitinRaj,
    expertise: [
      "Industrial Automation",
      "PLC Programming",
      "SCADA Systems",
      "Electrical Control Panels",
    ],
  },
  {
    name: "Er. George Albart Ronald",
    designation: "Director",
    qualification: "B.Tech Electrical Engineering",
    image: georgeRonald,
    expertise: [
      "Industrial Projects",
      "Electrical Engineering",
      "Project Management",
      "Client Solutions",
    ],
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="bg-[#020817] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* ================= Header ================= */}

        <div className="text-center max-w-3xl mx-auto mb-20">

          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold text-orange-400">

            <Award size={16} />

            OUR LEADERSHIP

          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white leading-tight">

            Meet the Visionaries Behind

            <span className="text-orange-500">
              {" "}
              Provolt Automation
            </span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">

            Our leadership combines engineering excellence,
            innovation and real industrial experience to
            deliver reliable automation solutions across
            manufacturing, infrastructure and process industries.

          </p>

        </div>

        {/* ================= Cards ================= */}

        <div className="grid lg:grid-cols-2 gap-10">

          {directors.map((director, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500 hover:shadow-[0_20px_60px_rgba(249,115,22,0.18)]"
            >

              {/* Image */}

              <div className="relative h-[380px] overflow-hidden">

                <img
                  src={director.image}
                  alt={director.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />

              </div>

              {/* Content */}

              <div className="px-8 py-8">

                <h3 className="text-3xl font-bold text-white">

                  {director.name}

                </h3>

                <p className="mt-2 font-semibold text-orange-500">

                  {director.designation}

                </p>

                <p className="mt-3 text-slate-400">

                  {director.qualification}

                </p>

                {/* Divider */}

                <div className="my-7 h-px bg-slate-700" />

                {/* Expertise */}

                <h4 className="mb-5 text-sm uppercase tracking-[3px] text-orange-400">

                  Expertise

                </h4>

                <div className="grid gap-4">

                  {director.expertise.map((item, i) => (

                    <div
                      key={i}
                      className="flex items-center gap-3"
                    >

                      <CheckCircle2
                        size={18}
                        className="text-orange-500"
                      />

                      <span className="text-slate-300">

                        {item}

                      </span>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* ================= Bottom Statement ================= */}

        <div className="mt-20">

          <div className="rounded-3xl border border-orange-500/20 bg-gradient-to-r from-orange-500/10 via-slate-900 to-blue-900/20 p-10">

            <h3 className="text-center text-3xl font-bold text-white">

              Leadership Driven by Engineering Excellence

            </h3>

            <p className="mx-auto mt-6 max-w-4xl text-center text-lg leading-8 text-slate-300">

              At <span className="font-semibold text-orange-400">
                Provolt Automation
              </span>,
              our leadership is committed to delivering
              innovative, efficient and future-ready industrial
              automation solutions. Every project is executed
              with a strong focus on quality, safety,
              reliability and long-term customer satisfaction.

            </p>

          </div>

        </div>

      </div>
    </section>
  );
}