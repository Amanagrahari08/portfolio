const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center">
      
      <p className="text-gray-200 border text-gray-200 px-4 py-1 rounded-full mb-4">
        Java Developer
      </p>

      <h1 className="text-5xl font-bold">
        Hi, I'm <span className="text-gray-200">Aman Agrahari</span>
      </h1>

      <p className="text-gray-400 mt-4">
        Building scalable and user-friendly web applications
      </p>

      <div className="mt-6 flex gap-4">
  
  <a href="#projects">
    <button className="bg-blue-400 text-black px-6 py-2 rounded">
      View Projects
    </button>
  </a>

  <a href="#contact">
    <button className="border border-white-400 px-6 py-2 rounded text-white-200">
      Contact Me
    </button>
  </a>

</div>

    </section>
  );
};

export default Hero;