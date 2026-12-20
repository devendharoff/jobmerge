import React from 'react';
import { X, Check } from 'lucide-react';
import { WaterButton } from './ui/WaterButton';
import { loadRazorpay } from '../utils/razorpay';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan?: (planTier: 'Free' | 'Pro' | 'Accelerator' | 'VIP') => void;
  currentPlan?: 'Free' | 'Pro' | 'Accelerator' | 'VIP';
  isOnboarding?: boolean;
}

export default function PricingModal({
  isOpen,
  onClose,
  onSelectPlan,
  currentPlan = 'Free',
  isOnboarding = false,
}: PricingModalProps) {
  const [checkoutError, setCheckoutError] = React.useState<string | null>(null);
  const [processingTier, setProcessingTier] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const handleCheckout = async (planTier: 'Free' | 'Pro' | 'Accelerator' | 'VIP') => {
    setCheckoutError(null);
    if (planTier === 'Free') {
      onSelectPlan?.('Free');
      onClose();
      return;
    }

    const apiTier = planTier === 'Accelerator' ? 'VIP' : planTier;
    setProcessingTier(planTier);

    try {
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planTier: apiTier }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData?.order_id) {
        setCheckoutError(orderData?.error || 'Unable to start checkout. Please sign in and try again.');
        setProcessingTier(null);
        return;
      }

      const loaded = await loadRazorpay();
      if (!loaded || !(window as any).Razorpay) {
        setCheckoutError('Failed to load Razorpay checkout. Please disable ad-blockers and try again.');
        setProcessingTier(null);
        return;
      }

      const rzp = new (window as any).Razorpay({
        key: orderData.key_id,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'JobMerge',
        description: `${apiTier} Plan Subscription`,
        order_id: orderData.order_id,
        handler: async (response: any) => {
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                planTier: apiTier,
              }),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData?.success) {
              setCheckoutError(verifyData?.error || 'Payment verification failed. Contact support if charged.');
              return;
            }
            onSelectPlan?.(planTier);
            onClose();
          } catch {
            setCheckoutError('Network error while verifying payment.');
          } finally {
            setProcessingTier(null);
          }
        },
        modal: {
          ondismiss: () => setProcessingTier(null),
        },
      });
      rzp.open();
    } catch {
      setCheckoutError('Unable to initiate payment checkout.');
      setProcessingTier(null);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6"
      onClick={!isOnboarding ? onClose : undefined}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#EBEAE6] rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-8 border border-black/15 space-y-6 relative"
      >
        {/* Close Button (Hidden during onboarding) */}
        {!isOnboarding && (
          <WaterButton
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 flex items-center justify-center bg-white text-black hover:bg-[#FF5400] hover:text-white border border-black/10 rounded-full transition-colors cursor-pointer z-20"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </WaterButton>
        )}

        {/* Modal Header */}
        <div className="text-center space-y-3 max-w-xl mx-auto pt-1 pr-6 sm:pr-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-[0.14em] border border-[#FF5400]/35">
            <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
            <span>Early Access Phase • Plans Reveal Soon</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-black tracking-tight leading-[0.98]"
            style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
          >
            PLANS WILL BE <span className="text-[#FF5400]">REVEALED SOON</span>
          </h2>

          <p className="text-xs sm:text-sm font-medium text-[#5c5652] leading-relaxed">
            Core features, resume reviews, and application tools are open for early adopters while official subscription tiers are finalized.
          </p>

          <div className="pt-1 flex items-center justify-center">
            <div className="px-4 py-1.5 rounded-full bg-[#F9E2E1] border border-[#FF5400]/30 text-black text-xs font-semibold inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
              <span>Full feature access unlocked for early users</span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch pt-2">
          {/* 1. Free Starter Plan */}
          <div className="bg-white border border-black/10 rounded-3xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold text-black font-display">Free Starter</h3>
                  <p className="text-xs font-medium text-[#5c5652] mt-0.5">Core job search &amp; tracking</p>
                </div>
                <span className="px-2.5 py-1 bg-[#EBEAE6] text-black text-[10px] font-bold uppercase rounded-full whitespace-nowrap shrink-0">
                  Active
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-3xl font-extrabold text-black font-display">Free</span>
                <span className="text-xs font-bold text-[#FF5400] whitespace-nowrap">/ Early Access</span>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-black/10 text-xs font-medium text-black/80">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span><strong>Unlimited Resumes</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span><strong>Auto Applications</strong> (LinkedIn + Indeed)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span>Job Search &amp; Salary Trends</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span>AI ATS Resume Score Checker</span>
                </div>
              </div>
            </div>

            <WaterButton
              type="button"
              onClick={() => handleCheckout('Free')}
              className={`w-full py-3 rounded-full text-xs font-bold transition-colors cursor-pointer text-center border ${
                currentPlan === 'Free'
                  ? 'bg-[#EBEAE6] text-black border-black/15'
                  : 'bg-white border-black/15 hover:bg-black hover:text-white text-black'
              }`}
            >
              {currentPlan === 'Free' ? 'Selected Free Starter' : 'Continue with Starter'}
            </WaterButton>
          </div>

          {/* 2. Job Hunter Pro (Highlighted) */}
          <div className="bg-white border-2 border-[#FF5400] rounded-3xl p-6 flex flex-col justify-between space-y-6 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 bg-[#FF5400] text-white text-[10px] font-bold uppercase tracking-wider rounded-full whitespace-nowrap">
              Most Anticipated
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold text-black font-display">Job Hunter Pro</h3>
                  <p className="text-xs font-medium text-[#FF5400] mt-0.5">Accelerate your search 10x</p>
                </div>
                <span className="px-2.5 py-1 bg-[#F9E2E1] text-black border border-[#FF5400]/30 text-[10px] font-bold uppercase rounded-full whitespace-nowrap shrink-0">
                  Soon
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-2xl font-extrabold text-black font-display whitespace-nowrap">
                  Revealing Soon
                </span>
                <span className="text-xs font-bold text-[#FF5400] whitespace-nowrap">• Launch Perks</span>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-black/10 text-xs font-medium text-black/85">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span><strong>Unlimited Resumes</strong> with all templates</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span><strong>Full ATS Score Checkers</strong> &amp; Optimizer</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span><strong>Multi-Portal Auto-Applying</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span>Priority Recruiter &amp; Salary Insights</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span>Direct Referral Alerts</span>
                </div>
              </div>
            </div>

            <WaterButton
              type="button"
              onClick={() => handleCheckout('Pro')}
              className={`w-full py-3 rounded-full text-xs font-bold transition-colors cursor-pointer text-center ${
                currentPlan === 'Pro'
                  ? 'bg-black text-white'
                  : 'bg-[#FF5400] hover:bg-black text-white'
              }`}
            >
              {currentPlan === 'Pro' ? 'Selected Job Hunter Pro' : 'Join Pro Early Access'}
            </WaterButton>
          </div>

          {/* 3. Career Accelerator */}
          <div className="bg-white border border-black/10 rounded-3xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold text-black font-display">Career Accelerator</h3>
                  <p className="text-xs font-medium text-[#5c5652] mt-0.5">Full-suite VIP career support</p>
                </div>
                <span className="px-2.5 py-1 bg-black text-white text-[10px] font-bold uppercase rounded-full whitespace-nowrap shrink-0">
                  VIP Suite
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-2xl font-extrabold text-black font-display whitespace-nowrap">
                  Revealing Soon
                </span>
                <span className="text-xs font-bold text-[#FF5400] whitespace-nowrap">• VIP Perks</span>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-black/10 text-xs font-medium text-black/80">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span><strong>Unlimited Auto-Apply &amp; Scans</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span><strong>AI-Enabled Custom Reports</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span><strong>1-on-1 AI Mock Interview Practice</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span><strong>Senior Recruiter Human Review</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF5400] shrink-0 stroke-[3]" />
                  <span>24/7 Priority Support &amp; Setup</span>
                </div>
              </div>
            </div>

            <WaterButton
              type="button"
              onClick={() => handleCheckout('Accelerator')}
              className={`w-full py-3 rounded-full text-xs font-bold transition-colors cursor-pointer text-center ${
                currentPlan === 'Accelerator'
                  ? 'bg-[#FF5400] text-white'
                  : 'bg-black hover:bg-[#FF5400] text-white'
              }`}
            >
              {currentPlan === 'Accelerator' ? 'Selected VIP Accelerator' : 'Claim Early VIP Access'}
            </WaterButton>
          </div>
        </div>

        {/* Footer Guarantee */}
        <p className="text-[11px] text-center text-[#5c5652] font-medium pt-1">
          Early adopters will receive grandfathered launch discounts and exclusive perks when official subscription plans are announced.
        </p>
      </div>
    </div>
  );
}
