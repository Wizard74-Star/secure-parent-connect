import React, { useState } from 'react';
import { Shield, CheckCircle, Lock, Eye, AlertTriangle, HelpCircle, ChevronDown, ChevronUp, Mail, Phone, MessageCircle, FileText, Users, Award } from 'lucide-react';

export default function SafetyCenter() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const safetyFeatures = [
    { icon: <Shield className="w-6 h-6" />, title: 'Identity Verification', desc: 'Every member goes through a multi-step identity verification process including government ID check.', color: 'bg-blue-100 text-blue-600' },
    { icon: <CheckCircle className="w-6 h-6" />, title: 'Background Checks', desc: 'Premium members undergo comprehensive background screening for maximum community safety.', color: 'bg-emerald-100 text-emerald-600' },
    { icon: <Lock className="w-6 h-6" />, title: 'Data Encryption', desc: 'All personal data and messages are encrypted end-to-end. Your information is never shared.', color: 'bg-purple-100 text-purple-600' },
    { icon: <Eye className="w-6 h-6" />, title: 'Community Moderation', desc: '24/7 moderation team reviews reports and ensures community guidelines are followed.', color: 'bg-amber-100 text-amber-600' },
    { icon: <AlertTriangle className="w-6 h-6" />, title: 'Report & Block', desc: 'Instantly report suspicious behavior or block users. Our team investigates within 24 hours.', color: 'bg-rose-100 text-rose-600' },
    { icon: <Users className="w-6 h-6" />, title: 'Verified Reviews', desc: 'Only verified attendees can leave reviews, ensuring authentic community feedback.', color: 'bg-cyan-100 text-cyan-600' },
  ];

  const faqs = [
    { q: 'How does the verification process work?', a: 'Our verification process has three levels: Basic (email verification), Verified (phone + ID check), and Premium (full background check). Each level unlocks more features and builds greater trust within the community.' },
    { q: 'Is my personal information safe?', a: 'Absolutely. We use bank-level encryption for all data. Your personal details are never shared with other members without your explicit consent. We comply with GDPR and CCPA regulations.' },
    { q: 'What happens if I report someone?', a: 'Reports are reviewed by our safety team within 24 hours. The reported user may be temporarily restricted while we investigate. Serious violations result in immediate account suspension.' },
    { q: 'Are playdates supervised?', a: 'Parents are required to be present at all playdates for children under 12. Hosts are responsible for ensuring a safe environment. We provide safety checklists for all hosts.' },
    { q: 'How do community credits work?', a: 'Credits are earned by hosting playdates, attending events, receiving positive reviews, and being an active community member. Credits can be spent to RSVP to playdates and access premium features.' },
    { q: 'What is the subscription cost?', a: 'Basic membership is free. Premium membership is $80/year and includes unlimited playdates, priority support, featured listings, and advanced verification badges.' },
    { q: 'Can I cancel my membership?', a: 'Yes, you can cancel your premium membership at any time. Your account will revert to the free tier at the end of your billing period. No cancellation fees.' },
    { q: 'How do I become a verified host?', a: 'Complete the verification process (ID check + background check), host at least 3 playdates, and maintain a 4.5+ rating. Verified hosts get a special badge and priority listing.' },
  ];

  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Shield className="w-4 h-4" />
          Your Safety is Our Priority
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 font-[Poppins] mb-4">Safety Center</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Learn about our comprehensive safety measures designed to protect every family in our community.
        </p>
      </div>

      {/* Safety Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
        {safetyFeatures.map((feature, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:border-blue-100 transition-all">
            <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
              {feature.icon}
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Trust Badges */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-12 mb-16 text-white">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold font-[Poppins] mb-2">Trust Verification Levels</h2>
          <p className="text-blue-200">Higher verification = greater community trust</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { level: 'Basic', icon: <Shield className="w-8 h-8" />, features: ['Email verified', 'Browse playdates', 'Join community feed', '50 welcome credits'], color: 'bg-white/10' },
            { level: 'Verified', icon: <CheckCircle className="w-8 h-8" />, features: ['Phone + ID verified', 'Host playdates', 'Direct messaging', 'Priority support'], color: 'bg-white/20', popular: true },
            { level: 'Premium', icon: <Award className="w-8 h-8" />, features: ['Background checked', 'Unlimited playdates', 'Featured listings', 'Premium badge'], color: 'bg-white/10' },
          ].map((tier, i) => (
            <div key={i} className={`${tier.color} rounded-2xl p-6 relative ${tier.popular ? 'ring-2 ring-amber-400' : ''}`}>
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 px-3 py-1 rounded-full text-xs font-bold">
                  Most Popular
                </span>
              )}
              <div className="text-center mb-4">
                {tier.icon}
                <h3 className="text-xl font-bold mt-2">{tier.level}</h3>
              </div>
              <ul className="space-y-2">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-blue-100">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="mb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 font-[Poppins] mb-2">Frequently Asked Questions</h2>
          <p className="text-gray-500">Everything you need to know about safety on TrustCircle</p>
        </div>
        <div className="space-y-3 max-w-3xl mx-auto">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                {openFaq === i ? (
                  <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openFaq === i && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 font-[Poppins] mb-4">Contact Support</h2>
          <p className="text-gray-500 mb-6">Have a safety concern or need help? Our team is here for you.</p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Email Support</p>
                <p className="text-gray-500 text-sm">safety@trustcircle.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Phone Support</p>
                <p className="text-gray-500 text-sm">1-800-TRUST-01 (24/7)</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Live Chat</p>
                <p className="text-gray-500 text-sm">Available Mon-Fri, 9am-6pm EST</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-4">Send us a message</h3>
          {formSubmitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-7 h-7 text-emerald-600" />
              </div>
              <p className="font-semibold text-gray-900">Message Sent!</p>
              <p className="text-gray-500 text-sm">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-3">
              <input
                type="text"
                value={contactForm.name}
                onChange={e => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Your name"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              />
              <input
                type="email"
                value={contactForm.email}
                onChange={e => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Your email"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              />
              <select
                value={contactForm.subject}
                onChange={e => setContactForm(prev => ({ ...prev, subject: e.target.value }))}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-600"
              >
                <option value="">Select a topic</option>
                <option>Safety Concern</option>
                <option>Report a User</option>
                <option>Account Issue</option>
                <option>Verification Help</option>
                <option>General Question</option>
              </select>
              <textarea
                value={contactForm.message}
                onChange={e => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Describe your concern..."
                rows={4}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
