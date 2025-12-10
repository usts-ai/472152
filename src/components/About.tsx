import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const stats = [
    { number: '10K+', label: 'Développeurs actifs' },
    { number: '500+', label: 'Entreprises partenaires' },
    { number: '50K+', label: 'Projets réalisés' },
    { number: '98%', label: 'Satisfaction client' },
  ];

  return (
    <section
      id="apropos"
      className="py-20 md:py-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#40E0D0] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#007BFF] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Pourquoi choisir{' '}
              <span className="bg-gradient-to-r from-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent">
                DevMobile
              </span>
              ?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              DevMobile est la plateforme de référence pour connecter les
              entreprises aux meilleurs développeurs mobiles. Notre application
              offre une expérience fluide et intuitive, avec des outils
              puissants pour gérer vos projets de développement mobile.
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Que vous soyez une startup en pleine croissance ou une entreprise
              établie, DevMobile vous accompagne dans la réalisation de vos
              projets mobiles avec des fonctionnalités avancées et une
              interface moderne.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#007BFF] rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all"
            >
              Découvrir l'application
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border border-white/20"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="text-4xl md:text-5xl font-bold text-white mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-white/80 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
