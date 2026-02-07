import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { X, Scissors, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  { name: "תספורת גברים", price: 70, duration: 45 },
  { name: "תספורת חיילים", price: 50, duration: 30 },
  { name: "עיצוב זקן", price: 20, duration: 15 }
];

export default function BookingModal({ isOpen, onClose, preselectedService }) {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (preselectedService) {
      const service = services.find(s => s.name === preselectedService);
      if (service) {
        setSelectedService(service);
      }
    }
  }, [preselectedService]);

  const handleBookNow = () => {
    // Redirect to Calendly
    window.open('https://calendly.com/orenhairstylish', '_blank');
  };

  const handleClose = () => {
    setSelectedService(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D2B1F]/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#FAF8F5] rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#FAF8F5] border-b border-[#EADDCA] p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#3D2B1F] font-serif">בחר שירות</h2>
              <button
                onClick={handleClose}
                className="w-10 h-10 rounded-lg bg-[#EADDCA] hover:bg-[#3D2B1F] hover:text-[#F5F5DC] transition-colors flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Services */}
            <div className="p-6 space-y-4">
              {services.map((service) => (
                <motion.div
                  key={service.name}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedService(service)}
                  className={`p-6 rounded-xl cursor-pointer transition-all ${
                    selectedService?.name === service.name
                      ? 'bg-[#3D2B1F] text-[#F5F5DC]'
                      : 'bg-[#EADDCA] hover:bg-[#3D2B1F]/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        selectedService?.name === service.name ? 'bg-[#F5F5DC]' : 'bg-[#FAF8F5]'
                      }`}>
                        <Scissors className={`w-6 h-6 ${
                          selectedService?.name === service.name ? 'text-[#3D2B1F]' : 'text-[#3D2B1F]'
                        }`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{service.name}</h3>
                        <p className={`text-sm ${
                          selectedService?.name === service.name ? 'text-[#F5F5DC]/70' : 'text-[#3D2B1F]/70'
                        }`}>
                          {service.duration} דקות
                        </p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold">
                      ₪{service.price}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Book Now Button */}
            <div className="p-6 border-t border-[#EADDCA]">
              <Button
                onClick={handleBookNow}
                disabled={!selectedService}
                className="w-full bg-[#1A1A1A] hover:bg-[#3D2B1F] text-[#F5F5DC] font-bold py-6 text-lg rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                {selectedService ? 'קבע תור עכשיו' : 'בחר שירות להמשך'}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
