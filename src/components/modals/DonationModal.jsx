import React, { useState } from 'react';
import { X, Heart, CreditCard, Smartphone, Building, CheckCircle, DollarSign } from 'lucide-react';

const DonationModal = ({ org, setShowDonateModal, darkMode, showToast }) => {
  const [amount, setAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isRecurring, setIsRecurring] = useState(false);

  if (!org) return null;

  const presetAmounts = [10, 25, 50, 100, 250, 500];

  const handlePresetAmount = (value) => {
    setSelectedAmount(value);
    setAmount(value.toString());
  };

  const handleDonate = () => {
    const finalAmount = amount || selectedAmount;
    if (finalAmount && finalAmount > 0) {
      showToast(`Thank you for donating $${finalAmount} to ${org.name}! ${isRecurring ? '(Monthly)' : ''}`);
      setShowDonateModal(null);
    } else {
      showToast('Please enter a valid amount');
    }
  };

  const paymentMethods = [
    { id: 'card', label: 'Credit Card', icon: CreditCard },
    { id: 'mobile', label: 'Mobile Money', icon: Smartphone },
    { id: 'bank', label: 'Bank Transfer', icon: Building },
  ];

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto animate-fade-in"
      onClick={() => setShowDonateModal(null)}
    >
      <div
        className={`relative w-full max-w-lg rounded-3xl shadow-2xl my-8 animate-scale-in ${
          darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-white'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setShowDonateModal(null)}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors z-10 ${
            darkMode
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center text-4xl shadow-lg">
              {org.logo}
            </div>
            <div className="flex-1">
              <h2 className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Support {org.name}
              </h2>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {org.mission}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Preset Amounts */}
          <div>
            <label className={`block text-sm font-semibold mb-3 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              Choose Amount
            </label>
            <div className="grid grid-cols-3 gap-3">
              {presetAmounts.map((preset) => (
                <button
                  key={preset}
                  onClick={() => handlePresetAmount(preset)}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    selectedAmount === preset
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105'
                      : darkMode
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  ${preset}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div>
            <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              Or Enter Custom Amount
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                min="1"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setSelectedAmount(null);
                }}
                className={`w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                  darkMode
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500'
                }`}
              />
            </div>
          </div>

          {/* Recurring Donation */}
          <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isRecurring}
                onChange={(e) => setIsRecurring(e.target.checked)}
                className="w-5 h-5 rounded text-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex-1">
                <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Make this a monthly donation
                </p>
                <p className="text-xs text-gray-500">
                  Help us make a lasting impact with recurring support
                </p>
              </div>
              <Heart className="w-5 h-5 text-red-500" />
            </label>
          </div>

          {/* Payment Method */}
          <div>
            <label className={`block text-sm font-semibold mb-3 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              Payment Method
            </label>
            <div className="grid grid-cols-3 gap-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`py-3 px-2 rounded-xl font-medium transition-all flex flex-col items-center gap-2 ${
                      paymentMethod === method.id
                        ? 'bg-blue-500 text-white shadow-lg scale-105'
                        : darkMode
                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-xs">{method.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Impact Preview */}
          <div className={`p-4 rounded-xl border ${
            darkMode ? 'bg-emerald-900/20 border-emerald-800' : 'bg-emerald-50 border-emerald-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
              <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Your Impact
              </p>
            </div>
            <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {amount || selectedAmount
                ? `Your donation of $${amount || selectedAmount} could help provide ${Math.floor((amount || selectedAmount) / 5)} meals to families in need!`
                : 'Enter an amount to see your potential impact'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
          <button
            onClick={() => setShowDonateModal(null)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleDonate}
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Heart className="w-5 h-5" />
            Donate ${amount || selectedAmount || '0'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DonationModal;
