import React, { useState, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import { supabase } from '@/lib/supabase';
import {
  Crown, Check, X, Shield, Zap, Users, Calendar, MessageCircle, Star,
  CreditCard, Receipt, AlertCircle, Loader2, ExternalLink, ArrowRight,
  RefreshCw, XCircle, CheckCircle, Clock, Download, ChevronDown, ChevronUp
} from 'lucide-react';

interface Subscription {
  id: string;
  plan: string;
  status: string;
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  stripe_subscription_id: string;
}

interface BillingEntry {
  id: string;
  amount: number;
  currency: string;
  status: string;
  description: string;
  invoice_url: string;
  created_at: string;
}

export default function PricingPage() {
  const { isAuthenticated, currentUser, setShowAuthModal, setAuthMode, updateProfile } = useApp();
  const [loading, setLoading] = useState(false);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [billingHistory, setBillingHistory] = useState<BillingEntry[]>([]);
  const [loadingSub, setLoadingSub] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [resuming, setResuming] = useState(false);
  const [showBilling, setShowBilling] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  // Check URL for payment result
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('payment') === 'success') {
      setPaymentSuccess(true);
      if (currentUser) {
        updateProfile({ membership_status: 'premium', verification_level: 'verified' });
      }
      window.history.replaceState({}, '', window.location.pathname);
      setTimeout(() => setPaymentSuccess(false), 8000);
    }
    if (params.get('payment') === 'cancelled') {
      setPaymentError('Payment was cancelled. You can try again anytime.');
      window.history.replaceState({}, '', window.location.pathname);
      setTimeout(() => setPaymentError(''), 5000);
    }
  }, []);

  // Fetch subscription and billing data
  useEffect(() => {
    if (isAuthenticated && currentUser) {
      fetchSubscription();
      fetchBillingHistory();
    }
  }, [isAuthenticated, currentUser]);

  const fetchSubscription = async () => {
    if (!currentUser) return;
    setLoadingSub(true);
    try {
      const { data, error } = await supabase.functions.invoke('stripe-handler', {
        body: { action: 'get-subscription', parent_id: currentUser.id }
      });
      if (data?.subscription) setSubscription(data.subscription);
    } catch (err) {
      console.error('Failed to fetch subscription:', err);
    }
    setLoadingSub(false);
  };

  const fetchBillingHistory = async () => {
    if (!currentUser) return;
    try {
      const { data } = await supabase.functions.invoke('stripe-handler', {
        body: { action: 'get-billing-history', parent_id: currentUser.id }
      });
      if (data?.history) setBillingHistory(data.history);
    } catch (err) {
      console.error('Failed to fetch billing:', err);
    }
  };

  const handleUpgrade = async () => {
    if (!isAuthenticated) {
      setAuthMode('signup');
      setShowAuthModal(true);
      return;
    }
    setLoading(true);
    setPaymentError('');
    try {
      const { data, error } = await supabase.functions.invoke('stripe-handler', {
        body: {
          action: 'create-checkout',
          parent_id: currentUser?.id,
          email: currentUser?.email,
          success_url: `${window.location.origin}?payment=success`,
          cancel_url: `${window.location.origin}?payment=cancelled`,
        }
      });
      if (error) throw new Error(error.message || 'Failed to create checkout session');
      if (data?.url) {
        window.location.href = data.url;
      } else if (data?.sessionId) {
        setPaymentError('Stripe checkout session created. Redirect not available in demo mode.');
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err: any) {
      console.error('Checkout error:', err);
      setPaymentError(err.message || 'Failed to start checkout. Please try again.');
    }
    setLoading(false);
  };

  const handleCancel = async () => {
    if (!currentUser) return;
    setCancelling(true);
    try {
      const { data, error } = await supabase.functions.invoke('stripe-handler', {
        body: { action: 'cancel-subscription', parent_id: currentUser.id }
      });
      if (data?.subscription) {
        setSubscription(data.subscription);
      }
      setShowCancelConfirm(false);
    } catch (err) {
      console.error('Cancel error:', err);
    }
    setCancelling(false);
  };

  const handleResume = async () => {
    if (!currentUser) return;
    setResuming(true);
    try {
      const { data } = await supabase.functions.invoke('stripe-handler', {
        body: { action: 'resume-subscription', parent_id: currentUser.id }
      });
      if (data?.subscription) {
        setSubscription(data.subscription);
      }
    } catch (err) {
      console.error('Resume error:', err);
    }
    setResuming(false);
  };

  const handleManageBilling = async () => {
    if (!currentUser) return;
    try {
      const { data } = await supabase.functions.invoke('stripe-handler', {
        body: { action: 'create-portal', parent_id: currentUser.id }
      });
      if (data?.url) window.location.href = data.url;
    } catch (err) {
      console.error('Portal error:', err);
    }
  };

  const isPremium = currentUser?.membership_status === 'premium';
  const isSubActive = subscription?.status === 'active' && !subscription?.cancel_at_period_end;
  const isSubCancelling = subscription?.cancel_at_period_end;

  const freeFeatures = [
    { text: 'Browse playdates', included: true },
    { text: 'Basic profile', included: true },
    { text: 'Community feed access', included: true },
    { text: '50 welcome credits', included: true },
    { text: 'Join up to 3 playdates/month', included: true },
    { text: 'Host unlimited playdates', included: false },
    { text: 'Direct messaging', included: false },
    { text: 'Verified badge', included: false },
    { text: 'Priority support', included: false },
    { text: 'Featured listings', included: false },
    { text: 'Advanced search filters', included: false },
    { text: 'Background check access', included: false },
  ];

  const premiumFeatures = [
    { text: 'Browse playdates', included: true },
    { text: 'Rich profile with badges', included: true },
    { text: 'Community feed access', included: true },
    { text: '200 bonus credits', included: true },
    { text: 'Unlimited playdates', included: true },
    { text: 'Host unlimited playdates', included: true },
    { text: 'Direct messaging', included: true },
    { text: 'Verified badge', included: true },
    { text: 'Priority 24/7 support', included: true },
    { text: 'Featured listings', included: true },
    { text: 'Advanced search filters', included: true },
    { text: 'Background check access', included: true },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Success Banner */}
      {paymentSuccess && (
        <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-start gap-4 animate-fade-in">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-bold text-emerald-800">Welcome to Premium!</h3>
            <p className="text-emerald-700 text-sm mt-1">
              Your membership is now active. You've received 100 bonus credits and your verified badge. Enjoy unlimited playdates!
            </p>
          </div>
        </div>
      )}

      {/* Error Banner */}
      {paymentError && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-4">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-700 text-sm">{paymentError}</p>
          </div>
          <button onClick={() => setPaymentError('')} className="ml-auto text-red-400 hover:text-red-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Crown className="w-4 h-4" />
          Choose Your Plan
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 font-[Poppins] mb-4">
          Invest in Your Family's Community
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Unlock the full TrustCircle experience with premium membership. More connections, more playdates, more peace of mind.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
        {/* Free Plan */}
        <div className="bg-white rounded-3xl border border-gray-200 p-8 relative">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900 font-[Poppins]">Free</h3>
            <p className="text-gray-500 text-sm mt-1">Get started with the basics</p>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-bold text-gray-900 font-[Poppins]">$0</span>
            <span className="text-gray-500 ml-1">/forever</span>
          </div>
          <div className="space-y-3 mb-8">
            {freeFeatures.map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                {f.included ? (
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-emerald-600" />
                  </div>
                ) : (
                  <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <X className="w-3 h-3 text-gray-400" />
                  </div>
                )}
                <span className={`text-sm ${f.included ? 'text-gray-700' : 'text-gray-400'}`}>{f.text}</span>
              </div>
            ))}
          </div>
          {!isPremium && (
            <div className="bg-gray-100 text-gray-600 text-center py-3 rounded-xl font-semibold text-sm">
              Current Plan
            </div>
          )}
        </div>

        {/* Premium Plan */}
        <div className="bg-white rounded-3xl border-2 border-blue-500 p-8 relative shadow-xl shadow-blue-100">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold">
            MOST POPULAR
          </div>
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900 font-[Poppins] flex items-center gap-2">
              Premium
              <Crown className="w-5 h-5 text-amber-500" />
            </h3>
            <p className="text-gray-500 text-sm mt-1">Everything you need for your family</p>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-bold text-gray-900 font-[Poppins]">$80</span>
            <span className="text-gray-500 ml-1">/year</span>
            <p className="text-emerald-600 text-sm font-medium mt-1">That's only $6.67/month</p>
          </div>
          <div className="space-y-3 mb-8">
            {premiumFeatures.map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-blue-600" />
                </div>
                <span className="text-sm text-gray-700">{f.text}</span>
              </div>
            ))}
          </div>
          {isPremium ? (
            <div className="bg-emerald-50 text-emerald-700 text-center py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Your Current Plan
            </div>
          ) : (
            <button
              onClick={handleUpgrade}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Upgrade to Premium
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Premium Benefits Showcase */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-12 mb-16 text-white">
        <h2 className="text-2xl font-bold font-[Poppins] text-center mb-8">Why Parents Love Premium</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Calendar className="w-6 h-6" />, title: 'Unlimited Playdates', desc: 'No limits on joining or hosting' },
            { icon: <Shield className="w-6 h-6" />, title: 'Verified Badge', desc: 'Build trust with other parents' },
            { icon: <MessageCircle className="w-6 h-6" />, title: 'Direct Messaging', desc: 'Coordinate privately with hosts' },
            { icon: <Zap className="w-6 h-6" />, title: 'Priority Support', desc: '24/7 dedicated assistance' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                {item.icon}
              </div>
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-blue-200 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Management (only for authenticated users) */}
      {isAuthenticated && (isPremium || subscription) && (
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-gray-900 font-[Poppins] mb-6">Subscription Management</h2>

          {/* Current Subscription Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">Premium Membership</h3>
                    {isSubCancelling ? (
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">Cancelling</span>
                    ) : isPremium ? (
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">Active</span>
                    ) : (
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold">
                        {subscription?.status || 'Inactive'}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm">$80.00/year - Annual billing</p>
                </div>
                <Crown className="w-8 h-8 text-amber-500" />
              </div>

              {subscription && (
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Current Period</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {subscription.current_period_start
                        ? new Date(subscription.current_period_start).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                        : 'N/A'}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">
                      {isSubCancelling ? 'Cancels On' : 'Renews On'}
                    </p>
                    <p className={`text-sm font-semibold ${isSubCancelling ? 'text-amber-600' : 'text-gray-900'}`}>
                      {subscription.current_period_end
                        ? new Date(subscription.current_period_end).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                        : 'N/A'}
                    </p>
                  </div>
                </div>
              )}

              {isSubCancelling && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-amber-800 text-sm font-medium">Your subscription is set to cancel</p>
                      <p className="text-amber-700 text-xs mt-1">
                        You'll continue to have premium access until your current period ends. After that, your account will revert to the free plan.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {isSubCancelling ? (
                  <button
                    onClick={handleResume}
                    disabled={resuming}
                    className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-60 text-sm"
                  >
                    {resuming ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                    Resume Subscription
                  </button>
                ) : isPremium ? (
                  <>
                    <button
                      onClick={handleManageBilling}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors text-sm"
                    >
                      <CreditCard className="w-4 h-4" />
                      Manage Billing
                    </button>
                    <button
                      onClick={() => setShowCancelConfirm(true)}
                      className="flex items-center gap-2 px-5 py-2.5 text-red-600 font-medium hover:bg-red-50 rounded-xl transition-colors text-sm"
                    >
                      <XCircle className="w-4 h-4" />
                      Cancel Subscription
                    </button>
                  </>
                ) : null}
              </div>
            </div>
          </div>

          {/* Cancel Confirmation Modal */}
          {showCancelConfirm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
                <div className="text-center mb-6">
                  <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="w-7 h-7 text-red-500" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Cancel Premium Membership?</h3>
                  <p className="text-gray-500 text-sm mt-2">
                    You'll lose access to unlimited playdates, direct messaging, verified badge, and priority support at the end of your current billing period.
                  </p>
                </div>
                <div className="bg-amber-50 rounded-xl p-4 mb-6">
                  <p className="text-amber-800 text-sm font-medium">What you'll lose:</p>
                  <ul className="text-amber-700 text-xs mt-2 space-y-1">
                    <li className="flex items-center gap-2"><X className="w-3 h-3" /> Unlimited playdates</li>
                    <li className="flex items-center gap-2"><X className="w-3 h-3" /> Direct messaging with parents</li>
                    <li className="flex items-center gap-2"><X className="w-3 h-3" /> Verified badge and priority support</li>
                    <li className="flex items-center gap-2"><X className="w-3 h-3" /> Featured listings and advanced filters</li>
                  </ul>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowCancelConfirm(false)}
                    className="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors text-sm"
                  >
                    Keep Premium
                  </button>
                  <button
                    onClick={handleCancel}
                    disabled={cancelling}
                    className="flex-1 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors disabled:opacity-60 text-sm flex items-center justify-center gap-2"
                  >
                    {cancelling ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Yes, Cancel'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Billing History */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <button
              onClick={() => setShowBilling(!showBilling)}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Receipt className="w-5 h-5 text-gray-500" />
                <h3 className="font-bold text-gray-900">Billing History</h3>
              </div>
              {showBilling ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>

            {showBilling && (
              <div className="border-t border-gray-100">
                {billingHistory.length > 0 ? (
                  <div className="divide-y divide-gray-50">
                    {billingHistory.map(entry => (
                      <div key={entry.id} className="px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            entry.status === 'paid' ? 'bg-emerald-100' : entry.status === 'failed' ? 'bg-red-100' : 'bg-gray-100'
                          }`}>
                            {entry.status === 'paid' ? (
                              <CheckCircle className="w-4 h-4 text-emerald-600" />
                            ) : entry.status === 'failed' ? (
                              <XCircle className="w-4 h-4 text-red-600" />
                            ) : (
                              <Clock className="w-4 h-4 text-gray-500" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{entry.description}</p>
                            <p className="text-xs text-gray-400">
                              {new Date(entry.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`font-bold text-sm ${entry.status === 'paid' ? 'text-gray-900' : 'text-red-600'}`}>
                            ${(entry.amount / 100).toFixed(2)}
                          </span>
                          {entry.invoice_url && (
                            <a
                              href={entry.invoice_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="View Invoice"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="px-6 py-8 text-center">
                    <Receipt className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">No billing history yet</p>
                    <p className="text-gray-400 text-xs mt-1">Your invoices will appear here after your first payment</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* FAQ */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 font-[Poppins] text-center mb-8">Pricing FAQ</h2>
        <div className="space-y-3">
          {[
            { q: 'Can I try premium features before subscribing?', a: 'New members get 50 free credits to try out playdates. You can browse all features and see what premium offers before committing.' },
            { q: 'What payment methods do you accept?', a: 'We accept all major credit cards (Visa, Mastercard, American Express) through our secure Stripe payment processor.' },
            { q: 'Can I cancel anytime?', a: 'Yes! You can cancel your premium subscription at any time. You\'ll continue to have access until the end of your current billing period.' },
            { q: 'Is there a refund policy?', a: 'We offer a 30-day money-back guarantee. If you\'re not satisfied within the first 30 days, contact us for a full refund.' },
            { q: 'Do you offer family or group discounts?', a: 'We\'re working on family plans! For now, each parent needs their own account. Stay tuned for group discounts.' },
          ].map((faq, i) => (
            <details key={i} className="bg-white rounded-xl border border-gray-100 group">
              <summary className="px-6 py-4 cursor-pointer font-semibold text-gray-900 text-sm list-none flex items-center justify-between hover:bg-gray-50 transition-colors">
                {faq.q}
                <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-4">
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Money-back guarantee */}
      <div className="max-w-2xl mx-auto mt-12 text-center">
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
          <Shield className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
          <h3 className="font-bold text-emerald-800 mb-2">30-Day Money-Back Guarantee</h3>
          <p className="text-emerald-700 text-sm">
            Not satisfied? Get a full refund within 30 days, no questions asked. We're confident you'll love TrustCircle Premium.
          </p>
        </div>
      </div>
    </div>
  );
}
