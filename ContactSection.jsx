import React from 'react';
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, MessageCircle, Instagram, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const workingHours = [
  { day: "ראשון", hours: "12:00 - 19:00" },
  { day: "שני", hours: "12:00 - 19:00" },
  { day: "שלישי", hours: "סגור" },
  { day: "רביעי", hours: "12:00 - 19:00" },
  { day: "חמישי", hours: "12:00 - 19:00" },
  { day: "שישי", hours: "12:00 - 15:00" },
  { day: "שבת", hours: "סגור" }
];

export default function ContactSection({ onBookClick }) {
  return (
    <section id="contact" className="py-24 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#3D2B1F]/70 text-sm font-medium tracking-wider uppercase mb-4 block">
            צור קשר
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#3D2B1F] mb-6 font-serif">
            בואו לבקר אותנו
          </h2>
          <p className="text-[#3D2B1F]/60 max-w-2xl mx-auto">
            מרכז עסקים עזריאלי חולון, בניין מילר בשמים
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden border-2 border-[#1A1A1A] h-[400px] shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3383.191!2d34.7791!3d32.0061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d4b7e3a1e5555%3A0x1234567890abcdef!2z15TXqden157XmdedIDI2LCDXl9eV15zXldefLCDXmdep16jXkNeZ15w!5e0!3m2!1she!2sil!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Location Card */}
            <div className="bg-white rounded-lg p-6 border border-[#EADDCA] shadow-lg shadow-[#3D2B1F]/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#EADDCA] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#3D2B1F]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#3D2B1F] mb-2 font-serif">כתובת</h3>
                  <p className="text-[#3D2B1F]/70">הרקמים 26, חולון</p>
                  <p className="text-[#3D2B1F]/70">(מרכז עסקים עזריאלי חולון)</p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white rounded-lg p-6 border border-[#EADDCA] shadow-lg shadow-[#3D2B1F]/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#EADDCA] flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-[#3D2B1F]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[#3D2B1F] mb-4 font-serif">שעות פעילות</h3>
                  <div className="space-y-2">
                    {workingHours.map((item) => (
                      <div key={item.day} className="flex justify-between text-sm">
                        <span className="text-[#3D2B1F]/70">{item.day}</span>
                        <span className={item.hours === "סגור" ? "text-red-600 font-medium" : "text-[#3D2B1F] font-medium"}>
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://wa.me/972500000000"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold py-6 rounded-lg shadow-md">
                  <MessageCircle className="w-5 h-5 ml-2" />
                  WhatsApp
                </Button>
              </a>
              <a
                href="https://waze.com/ul?q=הרקמים%2026%20חולון&navigate=yes"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-[#33CCFF] hover:bg-[#28B8E8] text-[#1A1A1A] font-bold py-6 rounded-lg shadow-md">
                  <Navigation className="w-5 h-5 ml-2" />
                  נווט עם Waze
                </Button>
              </a>
            </div>
            
            {/* Social */}
            <a
              href="https://instagram.com/oren_rubenov"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="w-full border-[#3D2B1F]/30 text-[#3D2B1F] hover:bg-[#EADDCA] py-4 rounded-lg font-medium">
                <Instagram className="w-5 h-5 ml-2" />
                עקבו אחרינו באינסטגרם
              </Button>
            </a>

            {/* CTA */}
            <Button
              onClick={onBookClick}
              className="w-full bg-[#1A1A1A] hover:bg-[#3D2B1F] text-[#F5F5DC] font-bold py-6 text-lg rounded-lg shadow-xl"
            >
              קבע תור עכשיו
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}