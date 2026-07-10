import TitleHeader from "../components/TitleHeader";

const AppShowcase = () => {
  return (
    <section id="education" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Education"
          sub="🎓 Building a foundation for data-driven solutions"
        />

        <div className="mt-16 grid-2-cols gap-8">
          <div className="card-border rounded-3xl p-10">
            <p className="text-white-50 uppercase tracking-[0.25em] text-sm mb-4">
              Academic Program
            </p>
            <h2 className="font-semibold text-4xl mb-4">
              Bachelor of Computer Applications (BCA)
            </h2>
            <p className="text-white-50 mb-2">
              Guru Gobind Singh Indraprastha University
            </p>
            <p className="text-white-50 font-medium mb-6">2024 - 2027</p>
            <ul className="list-disc ms-5 space-y-3 text-white-50">
              <li>Pursuing a degree focused on DBMS, data structures, and computational logic.</li>
              <li>Combining academic learning with analytics frameworks and SQL implementation.</li>
              <li>Applying programming and backend architecture to solve business problems.</li>
            </ul>
          </div>

          <div className="card-border rounded-3xl p-10">
            <p className="text-white-50 uppercase tracking-[0.25em] text-sm mb-4">
              About Me
            </p>
            <h2 className="font-semibold text-4xl mb-4">Data Analyst Profile</h2>
            <p className="text-white-50 leading-8">
              Technical and business-focused Data Analyst skilled in Python
              (Pandas, NumPy), SQL (PostgreSQL), Advanced Excel, and Power BI.
              Experienced in building end-to-end data pipelines, translating raw datasets into interactive dashboards, and delivering insights that support fast, scalable decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
