import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronRight, FiCheck, FiMenu, FiX } from 'react-icons/fi';

interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  steps,
  currentStep,
  onStepClick,
}) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <div className="w-full bg-white border-b sticky top-0 z-50">
      {/* Desktop View */}
      <div className="hidden md:block py-6 px-4 md:py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-2">
            {steps.map((step, idx) => (
              <div key={idx} className="flex items-center flex-1">
                <motion.button
                  onClick={() => {
                    onStepClick?.(idx);
                    setShowMobileMenu(false);
                  }}
                  className={`relative flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all flex-shrink-0 ${
                    idx < currentStep
                      ? 'bg-green-500 text-white cursor-pointer'
                      : idx === currentStep
                      ? 'bg-blue-500 text-white ring-4 ring-blue-200'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {idx < currentStep ? (
                    <FiCheck className="text-lg" />
                  ) : (
                    idx + 1
                  )}
                </motion.button>

                <div className="ml-2 hidden lg:block">
                  <p
                    className={`text-xs lg:text-sm font-medium truncate ${
                      idx <= currentStep ? 'text-gray-900' : 'text-gray-600'
                    }`}
                  >
                    {step}
                  </p>
                </div>

                {idx < steps.length - 1 && (
                  <motion.div
                    className={`hidden lg:block flex-1 h-1 mx-2 lg:mx-4 rounded-full transition-colors ${
                      idx < currentStep ? 'bg-green-500' : 'bg-gray-200'
                    }`}
                    layoutId={`line-${idx}`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile View - Compact Header */}
      <div className="md:hidden py-3 px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <motion.button
              onClick={() => {
                onStepClick?.(currentStep);
                setShowMobileMenu(!showMobileMenu);
              }}
              className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-semibold flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {currentStep < steps.length ? currentStep + 1 : steps.length}
            </motion.button>
            <div className="min-w-0">
              <p className="text-xs font-medium text-gray-500">Step {currentStep + 1}</p>
              <p className="text-sm font-semibold text-gray-900 truncate">
                {steps[currentStep]}
              </p>
            </div>
          </div>

          <motion.button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg p-2 flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {showMobileMenu ? <FiX size={20} /> : <FiMenu size={20} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {showMobileMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-3 pt-3 border-t max-h-64 overflow-y-auto"
            >
              <div className="grid grid-cols-2 gap-2">
                {steps.map((step, idx) => (
                  <motion.button
                    key={idx}
                    onClick={() => {
                      onStepClick?.(idx);
                      setShowMobileMenu(false);
                    }}
                    className={`p-3 rounded-lg text-sm font-medium transition-all text-center ${
                      idx < currentStep
                        ? 'bg-green-100 text-green-800'
                        : idx === currentStep
                        ? 'bg-blue-100 text-blue-800 ring-2 ring-blue-400'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="text-xs opacity-75 mb-1">
                      {idx < currentStep ? '✓' : idx === currentStep ? '●' : idx + 1}
                    </div>
                    <div className="text-xs truncate">{step}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default StepIndicator;
