import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        duration: 0.8
      }
    }
  };

  const scrollIndicatorVariants = {
    animate: {
      y: [0, 10, 0],
      transition: {
        repeat: Infinity,
        duration: 2,
        ease: 'easeInOut'
      }
    }
  };

  // Animated background elements
  const AnimatedShape = ({ delay, duration, size, position, color }) => (
    <motion.div
      className={`absolute rounded-full ${color} opacity-10`}
      style={{ width: size, height: size }}
      animate={{
        x: [0, 50, -50, 0],
        y: [0, -30, 30, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: 'easeInOut'
      }}
      initial={false}
    />
  );

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background with subtle gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50"></div>

      {/* Animated floating shapes */}
      <AnimatedShape delay={0} duration={20} size="80px" position="top-20 left-10" color="bg-primary-400" />
      <AnimatedShape delay={2} duration={25} size="120px" position="top-40 right-20" color="bg-secondary-400" />
      <AnimatedShape delay={4} duration={30} size="60px" position="bottom-40 left-20" color="bg-primary-300" />
      <AnimatedShape delay={6} duration={22} size="100px" position="bottom-20 right-10" color="bg-secondary-300" />
      <AnimatedShape delay={8} duration={28} size="70px" position="center left-1/4" color="bg-primary-200" />
      <AnimatedShape delay={10} duration={24} size="90px" position="center right-1/4" color="bg-secondary-200" />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          transform: 'rotate(45deg)'
        }}></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <motion.div
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900 leading-tight"
            variants={itemVariants}
          >
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">Maham</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
            variants={textVariants}
          >
            A passionate <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-600 to-primary-600 font-semibold">Frontend Developer</span> creating beautiful and functional web experiences
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            variants={itemVariants}
          >
            <motion.button
              className="btn-primary relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Get In Touch</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-secondary-600 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            <motion.button
              className="btn-secondary relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">View Projects</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>

          <motion.div
            className="flex flex-col items-center"
            variants={itemVariants}
          >
            <p className="text-gray-500 mb-2 text-sm">Scroll down to explore</p>
            <motion.div
              variants={scrollIndicatorVariants}
              animate="animate"
              className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center relative"
            >
              <motion.div
                className="w-1 h-3 bg-gray-400 rounded-full mt-2"
                initial={{ y: 0 }}
                animate={{ y: [0, 12, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;