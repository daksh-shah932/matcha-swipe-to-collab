'use client';

import { motion } from 'motion/react';

export default function CTASection() {
  return (
    <div className="bg-white py-32 px-12">
      <div className="max-w-[1100px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-[96px] leading-[0.93] mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', color: '#3d6b45' }}>
            brands.
          </h2>
          <h2 className="text-[96px] leading-[0.93] mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', color: '#c084fc' }}>
            creators.
          </h2>
          <h2 className="text-[96px] leading-[0.93]" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', color: '#111827' }}>
            matched.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="uppercase tracking-[0.2em] mb-8"
          style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280' }}
        >
          // join the waitlist — launching soon
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex gap-4 justify-center"
        >
          <a
            href="/onboarding"
            className="px-10 py-4 rounded-lg text-white hover:bg-black transition-colors"
            style={{ background: '#111827', fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}
          >
            join as a brand →
          </a>
          <a
            href="/onboarding"
            className="px-10 py-4 rounded-lg text-[#0d0d0d] hover:brightness-110 transition-all"
            style={{ background: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}
          >
            join as a creator →
          </a>
          <a
            href="/onboarding"
            className="px-10 py-4 rounded-lg bg-white border border-[#e5e7eb] text-[#111827] hover:bg-[#f9fafb] transition-colors"
            style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}
          >
            learn more
          </a>
        </motion.div>
      </div>
    </div>
  );
}