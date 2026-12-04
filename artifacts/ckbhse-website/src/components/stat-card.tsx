import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  delay?: number;
}

export function StatCard({
  icon: Icon,
  value,
  label,
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className="premium-surface premium-outline rounded-2xl p-6"
    >
      <div className="flex items-start gap-4">
        <div className="icon-mark flex-shrink-0">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <div className="font-display font-bold text-3xl tracking-tight text-foreground mb-1">
            {value}
          </div>
          <div className="text-sm text-muted-foreground font-medium">
            {label}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
