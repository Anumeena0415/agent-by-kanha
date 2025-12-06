'use client';

import { motion } from 'framer-motion';
import commissionsData from '@/data/commissions.json';
import type { CommissionTier } from '@/types';

export default function CommissionTable() {
  return (
    <section id="commission" className="py-24 sm:py-32 bg-gradient-to-b from-background-light/30 via-background-light/50 to-background scroll-mt-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary-700/6 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[120px]" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 px-4"
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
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
            Tiered Commission Structure
          </motion.h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            Earn competitive commissions based on your sales volume. Higher tiers unlock additional benefits.
          </p>
        </motion.div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-background-light border-b border-background-lighter">
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-white">Volume Range</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-white">Commission Rate</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-white">Example</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-white">Benefits</th>
              </tr>
            </thead>
            <tbody>
              {commissionsData.tiers.map((tier, index) => (
                <TableRow key={tier.id} tier={tier} index={index} />
              ))}
            </tbody>
          </table>
        </div>

        {/* UDS Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 bg-primary-900/30 rounded-2xl p-8 border border-primary-800/50"
        >
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-primary-700 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-3">
                {commissionsData.udsInfo.title}
              </h3>
              <p className="text-gray-300 mb-4">{commissionsData.udsInfo.description}</p>
              <ul className="space-y-2">
                {commissionsData.udsInfo.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-gray-300">
                    <svg className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Payout Terms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-400">
            <span className="font-semibold text-white">Payout:</span> {commissionsData.payoutTerms.standard} via {commissionsData.payoutTerms.method}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function TableRow({ tier, index }: { tier: CommissionTier; index: number }) {
  return (
    <motion.tr
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-background-light/50 border-b border-background-lighter hover:bg-background-light transition-colors"
      whileHover={{ x: 4 }}
    >
      <td className="px-4 sm:px-6 py-3 sm:py-4">
        <div className="text-white font-semibold text-sm sm:text-base">{tier.volumeRange}</div>
      </td>
      <td className="px-4 sm:px-6 py-3 sm:py-4">
        <motion.div
          className="text-primary-400 font-bold text-base sm:text-lg"
          whileHover={{ scale: 1.1 }}
        >
          {tier.commissionRate}
        </motion.div>
      </td>
      <td className="px-4 sm:px-6 py-3 sm:py-4">
        <div className="text-gray-300 text-sm sm:text-base">{tier.example}</div>
      </td>
      <td className="px-4 sm:px-6 py-3 sm:py-4">
        <ul className="space-y-1">
          {tier.features.map((feature, idx) => (
            <li key={idx} className="text-gray-400 text-sm flex items-start">
              <span className="text-primary-400 mr-2">•</span>
              {feature}
            </li>
          ))}
        </ul>
      </td>
    </motion.tr>
  );
}

