import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Authentification sécurisée',
      description:
        'Système d\'inscription et de connexion robuste pour protéger vos données et garantir la sécurité de votre compte.',
      icon: '🔐',
      gradient: 'from-[#007BFF] to-[#40E0D0]',
      image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?w=600&h=400&fit=crop&q=80',
    },
    {
      title: 'Notifications en temps réel',
      description:
        'Recevez des alertes instantanées pour les mises à jour importantes, les nouvelles opportunités et les messages.',
      icon: '🔔',
      gradient: 'from-[#7B1FA2] to-[#007BFF]',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop&q=80',
    },
    {
      title: 'Gestion de contenu intuitive',
      description:
        'Créez, modifiez et organisez votre contenu facilement avec une interface conviviale et des outils puissants.',
      icon: '📝',
      gradient: 'from-[#40E0D0] to-[#92FE9D]',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=80',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section
      id="fonctionnalites"
      className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Fonctionnalités{' '}
            <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
              principales
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les outils puissants qui font de DevMobile la solution
            idéale pour vos projets de développement mobile
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all overflow-hidden"
            >
              <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`}
              ></div>
              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="text-6xl mb-6"
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <div className="overflow-hidden rounded-xl mb-4">
                  <motion.img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-48 object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center text-[#007BFF] font-semibold group-hover:text-[#7B1FA2] transition-colors"
                >
                  En savoir plus
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
