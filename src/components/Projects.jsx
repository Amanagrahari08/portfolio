const Projects = () => {
  const projects = [
    {
      title: "ERP Grocery Management System",
      desc: [
        "Built a desktop-based ERP application using Java (Swing) and MySQL for managing inventory, billing, and user roles.",
        "Implemented role-based authentication, real-time stock updates, and GST-enabled billing system.",
        "Utilized JDBC for transaction management and designed a normalized database with automated invoice generation."
      ],
      tech: "Java, Swing, JDBC, MySQL"
    },
    {
      title: "Library Management System",
      desc: [
        "Built a desktop-based application using Java Swing, JDBC, and MySQL for managing books, members, and transactions.",
        "Implemented secure login system, CRUD operations, and real-time issue/return tracking.",
        "Designed relational database schema with automatic fine calculation."
      ],
      tech: "Java, Swing, JDBC, MySQL"
    },
    {
      title: "E-Learning Platform",
      desc: [
        "Developed a GUI-based desktop application using Java Swing, JDBC, and MySQL.",
        "Implemented role-based authentication with separate dashboards for students and teachers.",
        "Applied OOP principles for modular and scalable system design."
      ],
      tech: "Java, Swing, JDBC, MySQL"
    }
  ];

  return (
    <section id="projects" className="mt-20 text-center">

      <h2 className="text-3xl font-bold mb-10 text-gray-200">
        My <span className="text-gray-200">Projects</span>
      </h2>

      <div className="flex flex-wrap justify-center gap-6">

        {projects.map((p, i) => (
          <div
            key={i}
            className="border border-gray-600 p-6 rounded-lg w-[350px] text-left hover:scale-105 transition"
          >
            <h3 className="text-xl font-bold text-white-100 mb-3">
              {p.title}
            </h3>

            <ul className="text-white-200 text-sm list-disc ml-5 space-y-2">
              {p.desc.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>

            <p className="text-xs text-white-400 mt-4">
              Tech: {p.tech}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
};

export default Projects;