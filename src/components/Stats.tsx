import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const stats = [
  { number: '500+', label: 'Commandes traitées', icon: '📊' },
  { number: '98%', label: 'Satisfaction client', icon: '⭐' },
  { number: '24h', label: 'Délai moyen', icon: '⚡' },
  { number: '150+', label: 'Dessinateurs experts', icon: '👥' },
];

const StatCard: React.FC<{
  number: string;
  label: string;
  icon: string;
  index: number;
}> = ({ number, label, icon, index }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.05 }}
      className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-all duration-300"
    >
      <motion.div
        animate={isInView ? { rotate: [0, 10, -10, 0] } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
        className="text-5xl mb-4"
      >
        {icon}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.5 }}
      >
        <div className="text-4xl sm:text-5xl font-bold text-[#4A90E2] mb-2">
          {number}
        </div>
        <div className="text-lg text-[#7D7D7D] font-medium">{label}</div>
      </motion.div>
    </motion.div>
  );
};

const Stats: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#4A90E2] to-[#355E3B] relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Des résultats qui parlent
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Une plateforme fiable et performante pour tous vos besoins
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
