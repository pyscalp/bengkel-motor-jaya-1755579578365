// src/pages/AboutPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { Users, Check, Clock } from 'lucide-react'

function AboutPage() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Tentang Bengkel Motor Jaya"
          subtitle="Dedikasi kami untuk pelayanan terbaik dan kepuasan pelanggan."
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center gap-12 mb-16"
        >
          <div className="md:w-1/2">
            <img
              src="/images/about.svg"
              alt="About Us Illustration"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="md:w-1/2 text-gray-700">
            <h3 className="text-3xl font-bold text-primary mb-4">Misi Kami</h3>
            <p className="mb-4 text-lg leading-relaxed">
              Bengkel Motor Jaya didirikan dengan satu tujuan utama: menjadi bengkel motor terpercaya yang memberikan solusi perawatan dan perbaikan terbaik bagi setiap pengendara. Kami memahami betapa pentingnya motor bagi aktivitas sehari-hari Anda, oleh karena itu kami berkomitmen untuk menjaga performa dan keamanan motor Anda.
            </p>
            <p className="text-lg leading-relaxed">
              Dengan tim teknisi berpengalaman, penggunaan spare part original, dan standar layanan berkualitas tinggi, kami bertekad untuk selalu melebihi ekspektasi pelanggan. Kepuasan Anda adalah prioritas kami.
            </p>
          </div>
        </motion.div>

        <SectionTitle
          title="Nilai-nilai Kami"
          subtitle="Prinsip yang membimbing setiap langkah kami."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 rounded-lg shadow-lg bg-white text-center"
          >
            <Users size={48} className="text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2 text-primary">Profesionalisme</h4>
            <p className="text-gray-700">
              Setiap teknisi kami bekerja dengan standar profesionalisme tinggi, dari diagnosa hingga perbaikan.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-6 rounded-lg shadow-lg bg-white text-center"
          >
            <Check size={48} className="text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2 text-primary">Integritas</h4>
            <p className="text-gray-700">
              Kami menjunjung tinggi kejujuran dan transparansi dalam setiap layanan dan transaksi.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="p-6 rounded-lg shadow-lg bg-white text-center"
          >
            <Clock size={48} className="text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2 text-primary">Efisiensi</h4>
            <p className="text-gray-700">
              Kami berusaha menyelesaikan setiap pekerjaan dengan cepat dan tepat tanpa mengorbankan kualitas.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage