// src/pages/HomePage.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { Check, Star } from 'lucide-react'

function HomePage() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 md:py-32 overflow-hidden"
      >
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
              Bengkel Motor Jaya
            </h1>
            <p className="text-lg md:text-xl mb-8">
              Solusi Terbaik untuk Perawatan Motor Anda. Teknisi Berpengalaman, Service Berkualitas, Spare Part Original.
            </p>
            <Link
              to="/layanan"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
            >
              Lihat Layanan Kami
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:w-1/2 flex justify-center"
          >
            <img
              src="/images/hero.svg"
              alt="Motorcycle repair illustration"
              className="w-full max-w-md h-auto"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Mengapa Memilih Kami?"
            subtitle="Keunggulan yang membuat kami menjadi pilihan utama Anda."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 rounded-lg shadow-lg bg-gray-100"
            >
              <Check size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Teknisi Berpengalaman</h3>
              <p className="text-gray-700">
                Tim kami terdiri dari teknisi ahli yang terlatih dan berpengalaman dalam berbagai jenis motor.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 rounded-lg shadow-lg bg-gray-100"
            >
              <Star size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Service Berkualitas</h3>
              <p className="text-gray-700">
                Kami berkomitmen memberikan pelayanan terbaik dengan standar kualitas tinggi untuk kepuasan Anda.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-6 rounded-lg shadow-lg bg-gray-100"
            >
              <img src="/images/sparepart.svg" alt="Spare part icon" className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-2">Spare Part Original</h3>
              <p className="text-gray-700">
                Hanya menggunakan suku cadang asli untuk menjamin performa dan ketahanan motor Anda.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Siap untuk Perawatan Motor Terbaik?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg mb-8 max-w-2xl mx-auto"
          >
            Jangan tunda lagi, berikan motor Anda perawatan yang layak. Hubungi kami sekarang untuk jadwal servis!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              to="/kontak"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
            >
              Hubungi Kami
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage