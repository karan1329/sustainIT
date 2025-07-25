import React, { useState } from 'react';
import { motion } from 'framer-motion';
import tick_icon from '../assets/tick.svg';
import bluetick_icon from '../assets/bluetick.png';

interface PricingPlanProps {
  title: string;
  subtitle: string;
  price: string | { dollars: string; cents?: string };
  features: string[];
  buttonText: string;
  isPopular?: boolean;
  showContactSales?: boolean;
}

const PricingPlan: React.FC<PricingPlanProps> = ({
  title,
  subtitle,
  price,
  features,
  buttonText,
  isPopular,
  showContactSales
}) => (
  <div className={`relative h-full ${isPopular ? 'mt-[-16px] mb-[-16px]' : ''}`}>
    <div className={`${isPopular ? 'rounded-[32px] bg-[#28A462]' : ''} h-full`}>
      {isPopular && (
        <p className='text-center text-white mt-1'>
          <span className="text-white rounded-full text-sm font-medium"
            style={{ fontFamily: 'Clash Grotesk' }}>
            MOST POPULAR PLAN
          </span>
        </p>
      )}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`rounded-[32px] bg-[#1C1C1C] h-full flex flex-col ${
          isPopular 
            ? 'border border-[#28A462] py-8 px-6' 
            : 'border border-gray-800 p-6'
        }`}
        style={{ fontFamily: 'Clash Grotesk' }}
      >
        <div>
          <h3 className={`font-semibold text-white ${isPopular ? 'text-[36px]' : 'text-[28px]'}`}>{title}</h3>
          <p className="text-gray-500 mt-1 text-sm">{subtitle}</p>
          <div className="mt-4 flex items-baseline">
            {typeof price === 'string' ? (
              <span className={`font-semibold text-white ${isPopular ? 'text-[48px]' : 'text-[40px]'}`}>{price}</span>
            ) : (
              <>
                <span className={`font-semibold text-white ${isPopular ? 'text-[36px]' : 'text-[28px]'}`}>$</span>
                <span className={`font-semibold text-white ${isPopular ? 'text-[48px]' : 'text-[40px]'}`}>{price.dollars}</span>
                <span className="text-sm text-gray-500 ml-2">/per user</span>
              </>
            )}
          </div>
        </div>

        <ul className={`flex-grow ${isPopular ? 'mt-8 space-y-4' : 'mt-6 space-y-3'}`}>
          {features.map((feature, index) => {
            const isInheritedFeature = feature.startsWith('All starter features +') || feature.startsWith('All professional features +');
            return (
              <li key={index} className={`flex items-center text-white ${isPopular ? 'text-base' : 'text-sm'}`}>
                <img 
                  src={isInheritedFeature ? bluetick_icon : tick_icon} 
                  className={`flex-shrink-0 ${isPopular ? 'w-5 h-5 mr-3' : 'w-4 h-4 mr-2'}`}
                  alt={isInheritedFeature ? "Blue Tick" : "Tick"}
                />
                {feature}
              </li>
            );
          })}
        </ul>

        <div className={`${isPopular ? 'mt-8' : 'mt-6'}`}>
          <button
            className={`w-full rounded-full bg-white text-black font-medium hover:bg-gray-100 transition-colors ${
              isPopular ? 'py-4 text-base' : 'py-3 text-sm'
            }`}
            style={{ fontFamily: 'Clash Grotesk' }}
          >
            {buttonText}
          </button>
          {showContactSales && (
            <p className={`text-center ${isPopular ? 'mt-4 text-sm' : 'mt-3 text-xs'} text-gray-500`}>
              or <button className="text-white underline hover:no-underline">contact sales</button>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  </div>
);

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-800">
      <button
        className="w-full py-6 flex justify-between items-center text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg text-white">{question}</span>
        <svg
          className={`w-6 h-6 text-[#28A462] transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-48 pb-6' : 'max-h-0'
        }`}
      >
        <p className="text-gray-400">{answer}</p>
      </div>
    </div>
  );
};

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <div className="min-h-screen bg-[#1C1C1C] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-[#28A462]/10 text-[#28A462] px-4 py-1 rounded-full text-sm font-medium mb-4"
          >
            Pricing
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500
            }}
          >
            Simple Pricing,
            <br />
            Powerful Features
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg"
            style={{
              fontFamily: 'Manrope',
              fontWeight: 500
            }}
          >
            Simple, transparent pricing that grows with you. Try any plan free for 30 days.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-16 inline-flex items-center border border-white/5 bg-[#1C1C1C]/10 p-1 rounded-full">
            <button
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                billingCycle === 'monthly' ? 'bg-[#28A462] text-white' : 'text-gray-500'
              }`}
              onClick={() => setBillingCycle('monthly')}
            >
              Monthly billing
            </button>
            <button
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                billingCycle === 'annual' ? 'bg-[#28A462] text-white' : 'text-gray-500'
              }`}
              onClick={() => setBillingCycle('annual')}
            >
              Annual billing
            </button>
          </motion.div>
        </div>

        {/* Pricing Plans */}
        <div className="mt-16 pt-16 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <PricingPlan
            title="Starter"
            subtitle="Ideal for small projects"
            price="Free"
            features={[
              'Unlimited personal files',
              'Email support',
              'CSV data export',
              'Basic analytics dashboard',
              '1,000 API calls per month'
            ]}
            buttonText="Try for free"
          />
          <PricingPlan
            title="Professional"
            subtitle="For freelancers and startups"
            price={{ dollars: '15' }}
            features={[
              'All starter features +',
              'Up to 5 user accounts',
              'Team collaboration tools',
              'Custom dashboards',
              'Multiple data export formats',
              'Basic custom integrations'
            ]}
            buttonText="Select plan"
            isPopular
            showContactSales
          />
          <PricingPlan
            title="Organization"
            subtitle="For fast-growing businesses"
            price={{ dollars: '30' }}
            features={[
              'All professional features +',
              'Enterprise security suite',
              'Single Sign-On (SSO)',
              'Custom contract terms',
              'Dedicated phone support',
              'Custom integration support',
              'Compliance tools'
            ]}
            buttonText="Select plan"
            showContactSales
          />
        </div>

        {/* FAQ Section */}
        <div className="mt-32">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12"
          >
            FAQ
          </motion.h2>
          <div className="max-w-3xl mx-auto">
            <FAQItem
              question="Can I choose my meals?"
              answer="Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget."
            />
            <FAQItem
              question="When will I receive my order?"
              answer="Orders are typically processed and delivered within 2-3 business days."
            />
            <FAQItem
              question="Can I skip a delivery?"
              answer="Yes, you can skip or pause deliveries at any time through your account settings."
            />
            <FAQItem
              question="Can I add Extras to my delivery?"
              answer="Absolutely! You can customize your delivery with various extras from our menu."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing; 