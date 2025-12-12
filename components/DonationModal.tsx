import React, { useState, useEffect } from 'react';
import { X, Copy, CheckCircle, Smartphone, CreditCard, ShieldCheck, Heart } from 'lucide-react';
import { BKASH_NUMBER, APP_NAME } from '../constants';
import { generateImpactStatement, generateThankYouMessage } from '../services/geminiService';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCampaign?: string;
}

const AMOUNTS = [100, 500, 1000, 5000];

const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose, preselectedCampaign }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [amount, setAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [method, setMethod] = useState<'bkash' | 'card'>('bkash');
  const [donorName, setDonorName] = useState('');
  const [trxId, setTrxId] = useState('');
  const [impactText, setImpactText] = useState('');
  const [thankYouText, setThankYouText] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setImpactText('');
    }
  }, [isOpen]);

  useEffect(() => {
    const fetchImpact = async () => {
      setIsAiLoading(true);
      const val = customAmount ? parseInt(customAmount) : amount;
      if (val > 0) {
        const text = await generateImpactStatement(val, 'BDT');
        setImpactText(text);
      }
      setIsAiLoading(false);
    };

    const timer = setTimeout(() => {
        if(isOpen && step === 1) fetchImpact();
    }, 800);

    return () => clearTimeout(timer);
  }, [amount, customAmount, isOpen, step]);

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(BKASH_NUMBER);
    alert('Number copied to clipboard!');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAiLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate Thank You
    const tyMsg = await generateThankYouMessage(donorName || 'Donor');
    setThankYouText(tyMsg);
    
    setStep(3);
    setIsAiLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" onClick={onClose} aria-hidden="true"></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
          
          {/* Header */}
          <div className="bg-brand-50 px-4 py-3 sm:px-6 flex justify-between items-center border-b border-brand-100">
            <h3 className="text-lg leading-6 font-bold text-brand-900" id="modal-title">
              {step === 1 ? 'Make a Donation' : step === 2 ? 'Complete Payment' : 'Thank You!'}
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-500 focus:outline-none">
              <X size={24} />
            </button>
          </div>

          {/* Body */}
          <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            
            {/* Step 1: Choose Amount & Details */}
            {step === 1 && (
              <div className="space-y-6">
                 {preselectedCampaign && (
                    <div className="bg-blue-50 text-blue-800 text-sm px-3 py-2 rounded-md">
                        Donating to: <span className="font-semibold">{preselectedCampaign}</span>
                    </div>
                 )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Amount (BDT)</label>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        onClick={() => { setAmount(amt); setCustomAmount(''); }}
                        className={`py-2 px-2 text-sm rounded-lg border font-semibold transition-all ${
                          amount === amt && !customAmount
                            ? 'bg-brand-600 text-white border-brand-600 ring-2 ring-brand-300'
                            : 'bg-white text-gray-600 border-gray-300 hover:border-brand-400'
                        }`}
                      >
                        ৳{amt}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    placeholder="Enter custom amount"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                  />
                  
                  {/* AI Impact Statement */}
                  <div className="mt-3 min-h-[40px]">
                      {isAiLoading ? (
                          <div className="flex items-center gap-2 text-sm text-gray-400 animate-pulse">
                              <div className="w-2 h-2 bg-gray-400 rounded-full"></div> Calculating impact...
                          </div>
                      ) : impactText && (
                        <div className="flex items-start gap-2 text-sm text-brand-700 bg-brand-50 p-3 rounded-lg border border-brand-100">
                           <Heart size={16} className="mt-0.5 flex-shrink-0" />
                           <p className="italic">"{impactText}"</p>
                        </div>
                      )}
                  </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Information</label>
                    <input
                        type="text"
                        placeholder="Your Full Name"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 mb-3 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => setMethod('bkash')}
                            className={`flex items-center justify-center gap-2 p-3 border rounded-lg ${method === 'bkash' ? 'bg-pink-50 border-pink-500 text-pink-700' : 'bg-gray-50'}`}
                        >
                            <Smartphone size={20} />
                            <span className="font-bold">bKash</span>
                        </button>
                        <button
                             onClick={() => setMethod('card')}
                             className={`flex items-center justify-center gap-2 p-3 border rounded-lg ${method === 'card' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-gray-50'}`}
                        >
                            <CreditCard size={20} />
                            <span className="font-semibold">Card</span>
                        </button>
                    </div>
                </div>

                <button
                    disabled={(!amount && !customAmount) || !donorName}
                    onClick={() => setStep(2)}
                    className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all"
                >
                    Continue
                </button>
              </div>
            )}

            {/* Step 2: Payment Details (bKash focus) */}
            {step === 2 && (
              <div className="space-y-6">
                {method === 'bkash' ? (
                    <div className="bg-pink-50 border border-pink-100 rounded-xl p-6 text-center">
                        <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-pink-600">
                             <Smartphone size={32} />
                        </div>
                        <h4 className="font-bold text-gray-800 mb-2">Send Money via bKash</h4>
                        <p className="text-sm text-gray-600 mb-4">
                            Please use the <span className="font-semibold">Send Money</span> option in your bKash app.
                        </p>
                        <div className="bg-white border border-pink-200 rounded-lg p-3 flex items-center justify-between mb-6">
                            <span className="font-mono text-lg font-bold text-gray-800 tracking-wider">{BKASH_NUMBER}</span>
                            <button onClick={handleCopyNumber} className="text-pink-600 hover:bg-pink-50 p-2 rounded-md">
                                <Copy size={20} />
                            </button>
                        </div>

                        <form onSubmit={handlePaymentSubmit} className="text-left space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-gray-500 mb-1">Amount to Send</label>
                                <div className="text-xl font-bold text-gray-900">৳{customAmount || amount}</div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID (TrxID)</label>
                                <input 
                                    required
                                    type="text" 
                                    placeholder="e.g. 8J7S6D5F" 
                                    value={trxId}
                                    onChange={(e) => setTrxId(e.target.value.toUpperCase())}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none uppercase font-mono"
                                />
                                <p className="text-xs text-gray-500 mt-1">Found in the confirmation SMS from bKash.</p>
                            </div>

                            <button
                                type="submit"
                                disabled={trxId.length < 5 || isAiLoading}
                                className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2"
                            >
                                {isAiLoading ? 'Verifying...' : 'Confirm Donation'}
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <CreditCard size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">Card Payment Demo</h3>
                        <p className="text-gray-500 mt-2 text-sm">International card payments are simulated for this demo.</p>
                        <button 
                             onClick={(e) => handlePaymentSubmit(e)}
                             className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
                        >
                            Simulate Successful Payment
                        </button>
                    </div>
                )}
                <button onClick={() => setStep(1)} className="text-sm text-gray-500 hover:text-gray-900 underline w-full text-center">
                    Back to Amount
                </button>
              </div>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <div className="text-center py-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 animate-bounce">
                    <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Donation Received!</h3>
                <p className="text-gray-600 mb-6">
                    We have received your request. Once verified, you will receive an SMS confirmation.
                </p>
                
                {thankYouText && (
                    <div className="bg-brand-50 p-4 rounded-xl border border-brand-100 mb-8 relative">
                         <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white px-2 text-xs font-bold text-brand-600 uppercase tracking-widest">
                             Message from {APP_NAME}
                         </div>
                        <p className="text-brand-800 font-medium italic">"{thankYouText}"</p>
                    </div>
                )}

                <div className="bg-gray-50 rounded-lg p-4 text-left text-sm text-gray-500 mb-6">
                    <div className="flex justify-between mb-1">
                        <span>Transaction ID:</span>
                        <span className="font-mono font-bold text-gray-900">{trxId || 'DEMO-1234'}</span>
                    </div>
                    <div className="flex justify-between mb-1">
                        <span>Amount:</span>
                        <span className="font-bold text-gray-900">৳{customAmount || amount}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Date:</span>
                        <span>{new Date().toLocaleDateString()}</span>
                    </div>
                </div>

                <button
                    onClick={onClose}
                    className="w-full bg-gray-900 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:bg-black transition-all"
                >
                    Close
                </button>
              </div>
            )}

          </div>
          
          {step !== 3 && (
            <div className="bg-gray-50 px-4 py-3 sm:px-6 flex items-center justify-center gap-2 text-xs text-gray-400">
               <ShieldCheck size={14} />
               <span>Secure 256-bit SSL Encrypted Payment</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonationModal;