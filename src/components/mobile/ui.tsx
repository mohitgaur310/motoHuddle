import React from 'react';
import { Play } from 'lucide-react';
import logo from '../../assets/logo.png';

export const BRAND = 'MotoHuddle';

export const Section: React.FC<{
  id?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ id, className = '', children }) => (
  <section id={id} className={`scroll-mt-16 px-5 ${className}`}>
    <div className="mx-auto max-w-lg">{children}</div>
  </section>
);

export const Pill: React.FC<{ tone?: 'blue' | 'amber'; className?: string; children: React.ReactNode }> = ({
  tone = 'blue',
  className = '',
  children,
}) => (
  <span
    className={`flex h-6 w-fit items-center rounded-full px-[9px] text-[10px] font-bold ${
      tone === 'amber'
        ? 'bg-[#FFF3CD] text-[#805107] dark:bg-[#3A2F10] dark:text-[#FFD978]'
        : 'bg-m-tint text-brand-blue-light'
    } ${className}`}
  >
    {children}
  </span>
);

export const SectionHeading: React.FC<{
  pill: string;
  pillTone?: 'blue' | 'amber';
  title: React.ReactNode;
  text: string;
}> = ({ pill, pillTone, title, text }) => (
  <>
    <Pill tone={pillTone} className="uppercase">{pill}</Pill>
    <h2 className="mt-2.5 text-[32px] font-black leading-[34px] tracking-[-0.05em] text-m-ink">{title}</h2>
    <p className="mt-2.5 text-[15px] leading-[22px] text-m-muted">{text}</p>
  </>
);

export const Accent: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-brand-blue-light">{children}</span>
);

export const Logo: React.FC = () => (
  <span className="flex items-center gap-2">
    <img src={logo} alt="" className="h-[31px] w-auto shrink-0 object-contain" />
    <span className="flex flex-col">
      <span className="text-[14px] font-black uppercase leading-[15px] tracking-[-0.01em] text-m-ink">
        Moto<Accent>Huddle</Accent>
      </span>
      <span className="whitespace-nowrap text-[7px] font-semibold uppercase leading-[9px] text-brand-blue-light">
        Group rides, together
      </span>
    </span>
  </span>
);

export const StoreButtons: React.FC<{ onOpenDownload: () => void }> = ({ onOpenDownload }) => (
  <div className="grid grid-cols-2 gap-2">
    <button
      type="button"
      onClick={onOpenDownload}
      className="flex h-[54px] items-center justify-center gap-2.5 rounded-xl bg-[#0F172A] text-white dark:bg-white dark:text-[#0F172A]"
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 fill-current" aria-hidden="true">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
      </svg>
      <span className="text-left">
        <span className="block whitespace-nowrap text-[8px] font-semibold uppercase leading-[11px]">Download on the</span>
        <span className="block text-[13px] font-bold leading-4">App Store</span>
      </span>
    </button>
    <button
      type="button"
      onClick={onOpenDownload}
      className="flex h-[54px] items-center justify-center gap-2.5 rounded-xl border border-m-line bg-m-surface text-m-ink"
    >
      <Play className="h-[18px] w-[18px] shrink-0 text-brand-blue-light" />
      <span className="text-left">
        <span className="block whitespace-nowrap text-[8px] font-semibold uppercase leading-[11px]">Get it on</span>
        <span className="block text-[13px] font-bold leading-4">Google Play</span>
      </span>
    </button>
  </div>
);
