const About = () => {
  return (
    <section id="about" className="text-center">
      
      <h2 className="text-3xl font-bold mb-6 text-gray-200">
        About <span className="text-gray-200">Me</span>
      </h2>

      <p className="max-w-3xl mx-auto text-gray-400">
        I'm a passionate Java Developer with skills in C, Java, MySQL, Hibernate,
        HTML, and CSS. I enjoy building scalable applications and solving real-world
        problems with efficient code. I focus on clean design and performance.
      </p>

      <div className="flex justify-center gap-6 mt-10 flex-wrap">
        
        <div className="border p-6 rounded-lg w-48">
          <h3 className="text-2xl text-gray-200">6+</h3>
          <p className="text-gray-400">Technologies</p>
        </div>

        <div className="border p-6 rounded-lg w-48">
          <h3 className="text-2xl text-gray-200">3+</h3>
          <p className="text-gray-400">Projects</p>
        </div>

        <div className="border p-6 rounded-lg w-48">
          <h3 className="text-2xl text-gray-200">Full Stack</h3>
          <p className="text-gray-400">Focus</p>
        </div>

      </div>

    </section>
  );
};

export default About;