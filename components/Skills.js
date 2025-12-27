import { motion } from 'framer-motion';

const skills = [
  { name: "JavaScript", level: 90, category: "Frontend" },
  { name: "React", level: 85, category: "Frontend" },
  { name: "Next.js", level: 80, category: "Frontend" },
  { name: "TypeScript", level: 75, category: "Frontend" },
  { name: "Tailwind CSS", level: 95, category: "Styling" },
  { name: "HTML/CSS", level: 90, category: "Styling" },
  { name: "UI/UX Design", level: 70, category: "Design" },
  { name: "Framer Motion", level: 85, category: "Animation" }
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const skillVariants = {
    hidden: { width: 0, opacity: 0 },
    visible: (index) => ({
      width: `${skills[index].level}%`,
      opacity: 1,
      transition: {
        duration: 1.2,
        delay: index * 0.1,
        ease: 'easeOut'
      }
    })
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    },
    hover: {
      y: -5,
      transition: {
        duration: 0.2,
        ease: 'easeInOut'
      }
    }
  };

  // Group skills by category
  const categories = [...new Set(skills.map(skill => skill.category))];
  const skillsByCategory = categories.reduce((acc, category) => {
    acc[category] = skills.filter(skill => skill.category === category);
    return acc;
  }, {});

  return (
    <section id="skills" className="section-container">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          My technical skills and expertise across various technologies and domains
        </p>
      </motion.div>

      <motion.div
        className="space-y-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {categories.map((category, categoryIndex) => (
          <motion.div
            key={category}
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <span className="w-1 h-8 bg-primary-600 rounded-full mr-3"></span>
              {category}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillsByCategory[category].map((skill, index) => (
                <motion.div
                  key={`${category}-${index}`}
                  className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-semibold text-gray-900 text-lg">{skill.name}</span>
                    <span className="text-sm font-medium text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full relative"
                      variants={skillVariants}
                      custom={skills.indexOf(skill)}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                    >
                      <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
                    </motion.div>
                  </div>

                  {/* Skill level indicator */}
                  <div className="flex mt-2">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className={`w-2 h-2 rounded-full mx-1 ${
                          i < Math.ceil(skill.level / 20) ? 'bg-primary-500' : 'bg-gray-200'
                        }`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: (skills.indexOf(skill) * 0.1) + (i * 0.05) }}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;