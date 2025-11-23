import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#355E3B] via-[#4A90E2] to-[#D2B48C] relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10" />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-white/20 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Prêt à simplifier vos commandes de plans ?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Rejoignez des centaines de professionnels qui font confiance à notre
            plateforme pour leurs projets de plans incendie.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#355E3B] rounded-lg font-semibold text-lg hover:bg-[#F5F5F5] transition-colors"
            >
              Commencer gratuitement
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/20 backdrop-blur-md text-white rounded-lg font-semibold text-lg border-2 border-white/30 hover:bg-white/30 transition-colors"
            >
              Contacter un expert
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
