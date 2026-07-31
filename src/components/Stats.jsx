export default function Stats() {
  const stats = [
    { number: "15+", title: "Years Experience" },
    { number: "250+", title: "Projects Completed" },
    { number: "120+", title: "Happy Clients" },
    { number: "35+", title: "Engineers" },
  ];

  return (
    <section className="bg-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-8 text-center"
            >
              <h2 className="text-5xl font-bold text-orange-500">
                {item.number}
              </h2>

              <p className="mt-3">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}