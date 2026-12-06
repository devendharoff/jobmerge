/**
 * Shared Clerk appearance configuration matching JobMerge's #FF5400 brand theme.
 * Used in ClerkProvider (src/app/layout.tsx) and SignIn/SignUp screens (src/App.tsx).
 */
export const clerkAppearance = {
  options: {
    logoImageUrl: '/jobmerge-icon.svg',
    socialButtonsVariant: 'blockButton' as const,
    socialButtonsPlacement: 'top' as const,
  },
  variables: {
    colorPrimary: '#FF5400',
    colorPrimaryForeground: '#ffffff',
    colorBackground: '#ffffff',
    colorText: '#111827',
    colorTextSecondary: '#6b7280',
    colorInputBackground: '#f9fafb',
    colorInputText: '#111827',
    colorNeutral: '#111827',
    borderRadius: '0.75rem',
    fontFamily: 'var(--font-sans), Inter, system-ui, sans-serif',
  },
  elements: {
    rootBox: 'w-full flex justify-center',
    cardBox:
      'w-full max-w-[420px] rounded-2xl border border-gray-200/80 shadow-[0_20px_50px_rgba(15,23,42,0.08)] bg-white',
    card: 'px-7 py-8 sm:px-8',
    headerTitle: 'font-display font-bold tracking-tight text-gray-900 text-xl',
    headerSubtitle: 'text-gray-500 text-sm',
    socialButtonsBlockButton:
      'rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 font-medium transition-colors shadow-2xs',
    formButtonPrimary:
      'rounded-xl bg-[#FF5400] hover:bg-[#e04800] text-white font-semibold shadow-sm transition-colors',
    formFieldInput:
      'rounded-xl border-gray-200 bg-gray-50/70 focus:bg-white focus:border-[#FF5400] focus:ring-2 focus:ring-[#FF5400]/20 transition-all',
    formFieldLabel: 'text-xs font-semibold text-gray-700',
    footerActionLink: 'text-[#FF5400] hover:text-[#e04800] font-semibold',
    dividerLine: 'bg-gray-200',
    dividerText: 'text-xs text-gray-400 font-medium',
  },
};
