'use client';

import { motion } from 'framer-motion';
import HeroWith3D from '@/components/HeroWith3D';
import StatsBar from '@/components/StatsBar';
import Pillars from '@/components/Pillars';
import Button from '@/components/Button';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <HeroWith3D />
      <StatsBar />
      <Pillars />
      
      {/* Final CTA Section */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-background-light/30 via-background to-background relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-primary-700/8 rounded-full blur-[120px]" />
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary-500/6 rounded-full blur-[100px]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              background: 'linear-gradient(90deg, #ffffff, #14b8a6, #ffffff)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Ready to elevate your sales?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto px-4"
          >
            Join our network of successful agents and start earning competitive commissions with verified properties and fast payouts.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center px-4"
          >
            <Link href="/apply" className="group">
              <Button variant="primary" size="lg" className="w-full sm:w-auto relative overflow-hidden">
                <span className="relative z-10">Start Your Partnership Application</span>
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

