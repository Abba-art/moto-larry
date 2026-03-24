"use client";

import { motion } from "framer-motion";
import { MapPin, ShieldCheck, Clock, ArrowRight, Navigation } from "lucide-react";
import Link from "next/link";

export default function Home() {
  // Configuration des animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 md:py-24 max-w-7xl mx-auto w-full">
      
      {/* Section Hero */}
      <motion.div 
        className="text-center max-w-3xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-block mb-4 px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold tracking-wide">
          Rapide, Fiable, Sécurisé
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-6">
          Évitez les bouchons, <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
            commandez une moto.
          </span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-10 leading-relaxed">
          Que ce soit pour un trajet urgent vers Ndokoti, Akwa ou juste pour rentrer chez vous, trouvez un chauffeur de confiance en quelques secondes.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/client/map" 
            className="flex items-center justify-center gap-2 bg-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-600 hover:scale-105 transition-all shadow-lg shadow-orange-500/30"
          >
            <Navigation size={20} />
            Commander maintenant
          </Link>
          <Link 
            href="/driver/register" 
            className="flex items-center justify-center gap-2 bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-full text-lg font-semibold hover:border-slate-300 hover:bg-slate-50 transition-all"
          >
            Devenir chauffeur
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </motion.div>

      {/* Section Features */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
          <div className="bg-orange-100 p-4 rounded-2xl mb-6 text-orange-500">
            <Clock size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3">Gain de temps</h3>
          <p className="text-slate-500">Ne perdez plus de temps à attendre. Nos chauffeurs sont partout et arrivent en un rien de temps.</p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
          <div className="bg-orange-100 p-4 rounded-2xl mb-6 text-orange-500">
            <ShieldCheck size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3">Sécurité avant tout</h3>
          <p className="text-slate-500">Tous nos conducteurs sont vérifiés. Suivez votre course en temps réel pour un trajet serein.</p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
          <div className="bg-orange-100 p-4 rounded-2xl mb-6 text-orange-500">
            <MapPin size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3">Prix transparents</h3>
          <p className="text-slate-500">Connaissez le prix estimé à l&lsquo;avance avant même de valider votre commande. Pas de mauvaises surprises.</p>
        </motion.div>
      </motion.div>

    </div>
  );
}