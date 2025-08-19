import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-primary text-white py-8 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Bengkel Motor Jaya</h3>
          <p className="text-sm">
            Bengkel motor terpercaya dengan teknisi berpengalaman, service berkualitas dan spare part original.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Navigasi Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-accent transition-colors">Beranda</Link></li>
            <li><Link to="/tentang" className="hover:text-accent transition-colors">Tentang Kami</Link></li>
            <li><Link to="/layanan" className="hover:text-accent transition-colors">Layanan</Link></li>
            <li><Link to="/galeri" className="hover:text-accent transition-colors">Galeri</Link></li>
            <li><Link to="/kontak" className="hover:text-accent transition-colors">Kontak</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Hubungi Kami</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center">
              <MapPin size={18} className="mr-2 text-accent" />
              Jl. Raya Motor No. 123, Kota Jaya
            </li>
            <li className="flex items-center">
              <Phone size={18} className="mr-2 text-accent" />
              (021) 123-4567
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-2 text-accent" />
              info@bengkelmotorjaya.com
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-secondary mt-8 pt-4 text-center text-sm">
        &copy; {new Date().getFullYear()} Bengkel Motor Jaya. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer