const skills = [
  { name: "C", level: 80 },
  { name: "Java", level: 85 },
  { name: "MySQL", level: 75 },
  { name: "Hibernate", level: 70 },
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
];

const Skills = () => {
  return (
    <section id="skills" className="mt-20 ">
      
      <h2 className="text-3xl text-center font-bold mb-10">
        My <span className="text-gray-200">Skills</span>
      </h2>

      <div className="max-w-3xl mx-auto">
        {skills.map((skill) => (
          <div key={skill.name} className="mb-6">
            
            <div className="flex justify-between mb-1">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="w-full bg-gray-700 h-2 rounded">
              <div
                className="bg-blue-200 h-2 rounded"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Skills;