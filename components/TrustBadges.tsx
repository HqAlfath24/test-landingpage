'use client';

import { motion } from 'framer-motion';

const badges = [
  {
    icon: '🏆',
    title: 'Penerbit Terpercaya',
    description: 'Berpengalaman sejak 2010'
  },
  {
    icon: '✅',
    title: 'Produk Original',
    description: '100% kualitas terjamin'
  },
  {
    icon: '🚚',
    title: 'Gratis Ongkir',
    description: 'Untuk pembelian tertentu'
  },
  {
    icon: '💯',
    title: 'Garansi Kepuasan',
    description: 'Uang kembali 100%'
  }
];

export default function TrustBadges() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl mb-2">{badge.icon}</div>
              <h4 className="font-semibold text-gray-900 mb-1">{badge.title}</h4>
              <p className="text-sm text-gray-600">{badge.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
