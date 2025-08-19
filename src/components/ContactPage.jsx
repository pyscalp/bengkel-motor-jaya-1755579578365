// src/pages/ContactPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast' // Using react-hot-toast for notifications

function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    toast.success('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.')
    reset()
  }

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Hubungi Kami"
          subtitle="Kami siap membantu Anda. Jangan ragu untuk menghubungi kami!"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">Informasi Kontak</h3>
            <ul className="space-y-6 text-lg text-gray-700">
              <li className="flex items-start">
                <MapPin size={24} className="mr-4 text-accent flex-shrink-0 mt-1" />
                <div>
                  <span className="font-semibold">Alamat:</span><br />
                  Jl. Raya Motor No. 123, Kel. Mekar Jaya, Kec. Motor Sehat, Kota Jaya, 12345
                </div>
              </li>
              <li className="flex items-center">
                <Phone size={24} className="mr-4 text-accent flex-shrink-0" />
                <div>
                  <span className="font-semibold">Telepon:</span><br />
                  (021) 123-4567
                </div>
              </li>
              <li className="flex items-center">
                <Mail size={24} className="mr-4 text-accent flex-shrink-0" />
                <div>
                  <span className="font-semibold">Email:</span><br />
                  info@bengkelmotorjaya.com
                </div>
              </li>
              <li className="flex items-start">
                <Clock size={24} className="mr-4 text-accent flex-shrink-0 mt-1" />
                <div>
                  <span className="font-semibold">Jam Operasional:</span><br />
                  Senin - Sabtu: 08.00 - 17.00 WIB<br />
                  Minggu: Tutup
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">Kirim Pesan kepada Kami</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="name"
                  {...register('name', { required: 'Nama lengkap wajib diisi' })}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Nama Anda"
                />
                {errors.name && <p className="text-red-500 text-xs italic mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  {...register('email', {
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Alamat email tidak valid'
                    }
                  })}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="email@contoh.com"
                />
                {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">
                  Subjek
                </label>
                <input
                  type="text"
                  id="subject"
                  {...register('subject', { required: 'Subjek wajib diisi' })}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Subjek pesan Anda"
                />
                {errors.subject && <p className="text-red-500 text-xs italic mt-1">{errors.subject.message}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">
                  Pesan
                </label>
                <textarea
                  id="message"
                  rows="5"
                  {...register('message', { required: 'Pesan wajib diisi' })}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs italic mt-1">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full focus:outline-none focus:shadow-outline transition duration-300 transform hover:scale-105"
              >
                Kirim Pesan
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      <Toaster /> {/* Toaster for notifications */}
    </div>
  )
}

export default ContactPage