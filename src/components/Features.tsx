import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: '📋',
    title: 'Création de commandes simplifiée',
    description:
      'Soumettez vos commandes avec vos documents en quelques clics. Interface intuitive et sécurisée.',
    color: 'from-[#4A90E2] to-[#87CEEB]',
  },
  {
    icon: '🤖',
    title: 'Analyse automatique par IA',
    description:
      'OCR intelligent et détection automatique des informations sensibles pour protéger vos données.',
    color: 'from-[#355E3B] to-[#66BB6A]',
  },
  {
    icon: '💬',
    title: 'Messagerie anonymisée',
    description:
      'Communiquez en toute sécurité avec les dessinateurs sans révéler vos informations personnelles.',
    color: 'from-[#D2B48C] to-[#FFD700]',
  },
  {
    icon: '🔄',
    title: 'Workflow complet',
    description:
      'Gérez facilement toutes les étapes : commande, production, retouches et validation finale.',
    color: 'from-[#7D7D7D] to-[#B0B0B0]',
  },
  {
    icon: '🔒',
    title: 'Filigrane automatique',
    description:
      'Protection de vos fichiers avec filigrane jusqu\'à la validation et le paiement final.',
    color: 'from-[#4A90E2] to-[#355E3B]',
  },
  {
    icon: '💳',
    title: 'Paiement sécurisé',
    description:
      'Système de paiement via Stripe avec gestion automatique des rémunérations des dessinateurs.',
    color: 'from-[#E2725B] to-[#FF6F00]',
  },
];

const Features: React.FC = () => {
  return (
    <section id="fonctionnalités" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#355E3B] mb-4">
            Fonctionnalités puissantes
          </h2>
          <p className="text-xl text-[#7D7D7D] max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour gérer vos commandes de plans incendie
            en toute simplicité
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="text-5xl mb-4 inline-block"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-[#355E3B] mb-3">
                {feature.title}
              </h3>
              <p className="text-[#7D7D7D] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
