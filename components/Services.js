import { motion } from 'framer-motion';

const services = [
  {
    title: "Web Development",
    description: "Creating responsive and interactive websites using modern technologies like React, Next.js, and TypeScript.",
    icon: "💻"
  },
  {
    title: "UI/UX Design",
    description: "Designing intuitive and engaging user interfaces with focus on user experience and visual appeal.",
    icon: "🎨"
  },
  {
    title: "Frontend Optimization",
    description: "Optimizing web applications for performance, accessibility, and cross-browser compatibility.",
    icon: "⚡"
  },
  {
    title: "Responsive Design",
    description: "Building fully responsive websites that work seamlessly across all devices and screen sizes.",
    icon: "📱"
  }
];

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    },
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    }
  };

  return (
    <section id="services" className="section-container bg-gray-100">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Services</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          I offer a range of services to help bring your digital vision to life
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            variants={cardVariants}
            whileHover="hover"
            initial="hidden"
            animate="visible"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
            <p className="text-gray-600 leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Services;