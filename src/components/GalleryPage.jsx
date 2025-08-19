// src/pages/GalleryPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { Image } from 'lucide-react'

function GalleryPage() {
  const images = [
    { src: '/images/gallery1.svg', alt: 'Workshop Interior' },
    { src: '/images/gallery2.svg', alt: 'Technician Working' },
    { src: '/images/gallery3.svg', alt: 'Motorcycle Repair' },
    { src: '/images/gallery4.svg', alt: 'Spare Parts Display' },
    { src: '/images/gallery5.svg', alt: 'Customer Service' },
    { src: '/images/gallery6.svg', alt: 'Clean Workshop' },
  ]

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Galeri Kami"
          subtitle="Lihat sekilas suasana bengkel kami dan hasil kerja kami."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-lg shadow-lg bg-white"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Image size={48} className="text-white" />
              </div>
              <div className="p-4 text-center">
                <p className="text-lg font-semibold text-primary">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold text-secondary mb-4">
            Ingin Melihat Lebih Dekat?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Kunjungi bengkel kami secara langsung untuk pengalaman yang lebih lengkap.
          </p>
          <Link
            to="/kontak"
            className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
          >
            Dapatkan Arah
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default GalleryPage