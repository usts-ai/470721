import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Créez votre commande',
    description:
      'Téléchargez vos plans existants et précisez vos besoins. Notre système analyse automatiquement vos documents.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
  },
  {
    number: '02',
    title: 'Analyse intelligente',
    description:
      'L\'IA effectue une analyse complète : OCR, détection d\'informations sensibles et préparation pour le dessinateur.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
  },
  {
    number: '03',
    title: 'Production par un expert',
    description:
      'Un dessinateur qualifié prend en charge votre commande et produit vos plans selon vos spécifications.',
    image: 'https://images.unsplash.com/photo-1581092160565-273bda0c97d3?w=600&q=80',
  },
  {
    number: '04',
    title: 'Retouches et validation',
    description:
      'Communiquez via la messagerie anonymisée, demandez des retouches si nécessaire et validez le travail final.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
  },
  {
    number: '05',
    title: 'Paiement et livraison',
    description:
      'Une fois validé, le paiement est traité automatiquement et vous recevez vos plans sans filigrane.',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=600&q=80',
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section id="comment-ça-marche" className="py-20 bg-gradient-to-b from-white to-[#F5F5F5]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#355E3B] mb-4">
            Comment ça marche
          </h2>
          <p className="text-xl text-[#7D7D7D] max-w-2xl mx-auto">
            Un processus simple et sécurisé en 5 étapes
          </p>
        </motion.div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 items-center`}
            >
              <div className="flex-1">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                  className="inline-block mb-4"
                >
                  <span className="text-6xl font-bold text-[#4A90E2]/20">
                    {step.number}
                  </span>
                </motion.div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#355E3B] mb-4">
                  {step.title}
                </h3>
                <p className="text-lg text-[#7D7D7D] leading-relaxed">
                  {step.description}
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex-1 relative"
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="rounded-2xl shadow-xl w-full"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.5 }}
                  className="absolute inset-0 bg-gradient-to-t from-[#4A90E2]/20 to-transparent rounded-2xl"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
