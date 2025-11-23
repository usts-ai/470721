import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1C1C] text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 mb-4"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#4A90E2] to-[#355E3B] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="text-xl font-bold">PlanPro</span>
            </motion.div>
            <p className="text-gray-400 text-sm">
              La plateforme de référence pour vos plans incendie. Simple, sécurisée
              et efficace.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-[#4A90E2]">Produit</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Fonctionnalités', 'Tarifs', 'Sécurité', 'API'].map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5, color: '#4A90E2' }}
                    className="hover:text-[#4A90E2] transition-colors cursor-pointer"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-[#4A90E2]">Entreprise</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {['À propos', 'Blog', 'Carrières', 'Contact'].map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5, color: '#4A90E2' }}
                    className="hover:text-[#4A90E2] transition-colors cursor-pointer"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-[#4A90E2]">Légal</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Mentions légales', 'CGU', 'Politique de confidentialité', 'Cookies'].map(
                (item) => (
                  <li key={item}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#4A90E2' }}
                      className="hover:text-[#4A90E2] transition-colors cursor-pointer"
                    >
                      {item}
                    </motion.a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 sm:mb-0">
            © {currentYear} PlanPro. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
              <motion.a
                key={social}
                href="#"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-400 hover:text-[#4A90E2] transition-colors"
                aria-label={social}
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10C22 6.477 17.523 2 12 2z" />
                </svg>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
