const Services = () => {
  return (
    <section id="services" className="mt-20 text-center">

      <h2 className="text-3xl font-bold mb-10">
        My <span className="text-gray-200">Services</span>
      </h2>

      <div className="flex flex-wrap justify-center gap-6">

        <div className="border border-gray-600 p-6 rounded-lg w-72 hover:scale-105 transition">
          <h3 className="text-xl font-bold">Web Development</h3>
          <p className="text-gray-400 mt-2">
            Modern, responsive websites and web applications using React, HTML,
            CSS, and JavaScript.
          </p>
        </div>

        <div className="border border-gray-600 p-6 rounded-lg w-72 hover:scale-105 transition">
          <h3 className="text-xl font-bold">Bug Fixing</h3>
          <p className="text-gray-400 mt-2">
            Identify and resolve bugs efficiently with clean, maintainable code solutions.
          </p>
        </div>

        <div className="border border-gray-600 p-6 rounded-lg w-72 hover:scale-105 transition">
          <h3 className="text-xl font-bold">Java Projects</h3>
          <p className="text-gray-400 mt-2">
            Robust backend applications and desktop software using Java, JDBC, and MySQL.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Services;