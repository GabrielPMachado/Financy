import { Clock, Home, PieChart, Settings } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

export type NavView = 'home' | 'analise' | 'contas' | 'config';

const TABS = [
  { key: 'home', label: 'Início', icon: Home },
  { key: 'contas', label: 'Freelancer', icon: Clock },
  { key: 'analise', label: 'Análise', icon: PieChart },
  { key: 'config', label: 'Ajustes', icon: Settings },
] as const;

interface BottomNavProps {
  active: NavView;
  /** pendências a receber: selo na aba Freelancer */
  pendingCount: number;
  onSelect: (view: NavView) => void;
}

/** Menu de baixo: uma pílula única desliza até a aba ativa, e o ícone dá um pulinho. */
export default function BottomNav({ active, pendingCount, onSelect }: BottomNavProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.nav
        layoutRoot
        aria-label="Navegação principal"
        className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-4 z-40 max-w-md mx-auto rounded-full glass p-1.5"
      >
        <div className="flex items-center gap-1">
          {TABS.map(({ key, label, icon: TabIcon }) => {
            const isActive = active === key;
            const badge = key === 'contas' ? pendingCount : 0;
            return (
              <button
                key={key}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelect(key)}
                className="relative flex-auto min-w-0 flex items-center justify-center gap-1 h-11 px-0.5 rounded-full text-[11px] font-semibold active:scale-95 transition-transform"
              >
                {isActive && (
                  <motion.span
                    aria-hidden
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    style={{ borderRadius: 9999 }}
                    className="absolute inset-0 bg-slate-900/[0.06] dark:bg-white/[0.12] border border-slate-900/10 dark:border-white/[0.14] dark:border-t-white/[0.22]"
                  />
                )}
                <TabIcon
                  key={isActive ? `${key}-on` : key}
                  className={`relative w-[18px] h-[18px] shrink-0 ${isActive ? 'text-slate-900 dark:text-white tab-bounce' : 'text-slate-500 dark:text-slate-400'}`}
                  strokeWidth={isActive ? 2.3 : 2}
                />
                <span className={`relative truncate ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>{label}</span>
                {badge > 0 && !isActive && (
                  <span className="absolute -top-1 right-0 bg-amber-500 text-white font-bold text-[9px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </motion.nav>
    </MotionConfig>
  );
}
