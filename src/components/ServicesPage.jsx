// src/pages/ServicesPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { Truck, Package, CreditCard } from 'lucide-react' // Using available icons as placeholders

function ServicesPage() {
  const services = [
    {
      name: 'Servis Rutin & Tune Up',
      description: 'Perawatan berkala untuk menjaga performa mesin tetap optimal dan efisien.',
      icon: '/images/service1.svg', // Spark plug
    },
    {
      name: 'Ganti Oli & Filter',
      description: 'Penggantian oli mesin dan filter untuk pelumasan maksimal dan kebersihan mesin.',
      icon: '/images/service2.svg', // Oil drop
    },
    {
      name: 'Perbaikan Rem',
      description: 'Pengecekan, pembersihan, dan penggantian komponen rem untuk keamanan berkendara.',
      icon: '/images/service3.svg', // Brake disc
    },
    {
      name: 'Perbaikan Kelistrikan',
      description: 'Diagnosa dan perbaikan masalah kelistrikan motor, dari lampu hingga starter.',
      icon: '/images/service4.svg', // Battery
    },
    {
      name: 'Ganti Ban & Velg',
      description: 'Pemasangan ban baru, balancing, dan perbaikan velg untuk kenyamanan dan stabilitas.',
      icon: '/images/service5.svg', // Tire
    },
    {
      name: 'Turun Mesin (Overhaul)',
      description: 'Perbaikan menyeluruh pada mesin motor untuk mengembalikan performa seperti baru.',
      icon: '/images/service6.svg', // Engine
    },
  ]

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Layanan Kami"
          subtitle="Kami menawarkan berbagai layanan perawatan dan perbaikan motor yang komprehensif."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center"
            >
              <img src={service.icon} alt={service.name} className="w-20 h-20 mb-4 text-primary" />
              <h3 className="text-xl font-semibold text-primary mb-2">{service.name}</h3>
              <p className="text-gray-700">{service.description}</p>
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
            Butuh Layanan Khusus?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Jangan ragu untuk menghubungi kami jika Anda memiliki kebutuhan servis yang tidak tercantum di atas.
            Kami siap membantu!
          </p>
          <Link
            to="/kontak"
            className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
          >
            Hubungi Kami Sekarang
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default ServicesPage