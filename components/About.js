import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  };

  return (
    <section id="about" className="section-container">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">About Me</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Get to know me better and discover my journey in web development
        </p>
      </motion.div>

      <motion.div
        className="flex flex-col lg:flex-row items-center gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div
          className="flex-1"
          variants={itemVariants}
        >
          <motion.div
            className="w-full h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl"
            variants={imageVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-full h-full bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center">
              <div className="text-white text-6xl">M</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex-1"
          variants={itemVariants}
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Hello! I'm Maham</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            I'm a passionate frontend developer with expertise in creating beautiful, functional, and user-friendly web applications.
            With a keen eye for design and a love for clean code, I bring ideas to life through the power of web technologies.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            My journey in web development started 5 years ago, and I've been continuously learning and growing in this field.
            I specialize in React, Next.js, and modern CSS frameworks, always staying up-to-date with the latest industry trends and best practices.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-primary-100 text-primary-800 px-4 py-2 rounded-lg font-medium">
              ✨ Frontend Development
            </div>
            <div className="bg-secondary-100 text-secondary-800 px-4 py-2 rounded-lg font-medium">
              🎨 UI/UX Design
            </div>
            <div className="bg-primary-100 text-primary-800 px-4 py-2 rounded-lg font-medium">
              🚀 Performance
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;