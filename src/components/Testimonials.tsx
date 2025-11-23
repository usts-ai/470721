import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Marie Dubois',
    role: 'Architecte',
    company: 'Architecture Moderne',
    content:
      'Une plateforme exceptionnelle ! Le processus est fluide, les dessinateurs sont réactifs et la qualité des plans est irréprochable.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    rating: 5,
  },
  {
    name: 'Jean Martin',
    role: 'Chef de projet',
    company: 'BTP Construction',
    content:
      'L\'analyse automatique par IA nous fait gagner un temps précieux. Le système de messagerie anonymisée est parfait pour protéger nos données.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    rating: 5,
  },
  {
    name: 'Sophie Laurent',
    role: 'Responsable sécurité',
    company: 'Groupe Immobilier',
    content:
      'La gestion des retouches et le workflow complet sont très bien pensés. Nous avons réduit nos délais de validation de 50%.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    rating: 5,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#355E3B] mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-xl text-[#7D7D7D] max-w-2xl mx-auto">
            Découvrez les témoignages de nos utilisateurs satisfaits
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-white to-[#F5F5F5] p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2 + i * 0.1 }}
                    className="text-yellow-400 text-xl"
                  >
                    ★
                  </motion.span>
                ))}
              </div>
              <p className="text-[#7D7D7D] mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              <div className="flex items-center">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <div className="font-bold text-[#355E3B]">{testimonial.name}</div>
                  <div className="text-sm text-[#7D7D7D]">
                    {testimonial.role} - {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
