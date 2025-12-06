'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCounter } from '@/hooks/useCounter';
import statsData from '@/data/stats.json';

export default function StatsBar() {
  return (
    <section className="bg-background-light/30 backdrop-blur-sm border-y border-white/5 py-12 sm:py-16 overflow-hidden relative">
      {/* Sophisticated gradient overlay - Montfort style */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-700/8 via-transparent to-primary-500/8 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-700/3 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {statsData.stats.map((stat, index) => (
            <StatItem key={stat.id} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ stat, index }: { stat: typeof statsData.stats[0]; index: number }) {
  const numericValue = parseFloat(stat.value.replace(/[^0-9.]/g, ''));
  const isNumeric = !isNaN(numericValue);
  const { count, start, isAnimating } = useCounter(isNumeric ? numericValue : 0, 2000, stat.suffix);

  useEffect(() => {
    const timer = setTimeout(() => start(), index * 100);
    return () => clearTimeout(timer);
  }, [start, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="text-center p-4 rounded-xl hover:bg-background/50 transition-all cursor-default border border-transparent hover:border-primary-700/30 hover:shadow-lg hover:shadow-primary-700/10"
    >
      <motion.div
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-400 mb-2"
        animate={isAnimating ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        {isNumeric ? (
          <>
            {stat.value.includes('$') && '$'}
            {Math.floor(count).toLocaleString()}
            {stat.value.includes('+') && '+'}
            {stat.value.includes('%') && '%'}
            {stat.suffix}
          </>
        ) : (
          stat.value
        )}
      </motion.div>
      <div className="text-xs sm:text-sm md:text-base text-gray-400">{stat.label}</div>
    </motion.div>
  );
}

