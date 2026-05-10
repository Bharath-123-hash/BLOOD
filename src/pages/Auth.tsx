import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ChevronLeft, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { Input } from '@/src/components/ui/Input';
import { Button } from '@/src/components/ui/Button';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let interval: any;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1500);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="h-20 w-20 bg-red-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-red-200">
            <motion.div
               animate={{ scale: [1, 1.1, 1] }}
               transition={{ duration: 2, repeat: Infinity }}
            >
              <ShieldCheck size={40} className="text-white" />
            </motion.div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-zinc-900 tracking-tight uppercase">
              {step === 'phone' ? 'Welcome Back' : 'Verification'}
            </h1>
            <p className="text-zinc-500 font-medium">
              {step === 'phone' 
                ? 'Enter your phone number to continue' 
                : `We've sent a code to ${phoneNumber}`}
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 'phone' ? (
            <motion.form
              key="phone-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handlePhoneSubmit}
              className="space-y-6"
            >
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="flex items-center justify-center w-20 h-14 bg-white border border-zinc-200 rounded-2xl font-bold text-zinc-900 shadow-sm">
                    +91
                  </div>
                  <Input
                    className="h-14 text-lg font-black tracking-widest bg-white"
                    placeholder="98765 43210"
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>

              <Button 
                isLoading={isLoading} 
                className="w-full h-14 rounded-2xl text-lg font-black group"
                disabled={phoneNumber.length < 10}
              >
                Send OTP
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <p className="text-center text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-relaxed">
                By continuing, you agree to our <span className="text-zinc-600 underline">Terms</span> and <span className="text-zinc-600 underline">Privacy Policy</span>.
              </p>
            </motion.form>
          ) : (
            <motion.div
              key="otp-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-center gap-2 md:gap-3">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="number"
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    className="w-12 h-16 md:w-14 md:h-20 bg-white border border-zinc-200 rounded-2xl text-center text-3xl font-black focus:ring-4 focus:ring-red-500/10 focus:border-red-500 focus:outline-none transition-all"
                  />
                ))}
              </div>

              <div className="space-y-6">
                <Button 
                  isLoading={isLoading} 
                  className="w-full h-14 rounded-2xl text-lg font-black"
                  onClick={handleVerify}
                  disabled={otp.some(d => !d)}
                >
                  Verify & Enter
                </Button>

                <div className="flex flex-col items-center gap-4">
                  {timer > 0 ? (
                    <p className="text-sm font-bold text-zinc-400 uppercase tracking-tight">
                      Resend code in <span className="text-red-600">{timer}s</span>
                    </p>
                  ) : (
                    <button className="text-sm font-black text-red-600 uppercase tracking-widest hover:underline decoration-2 underline-offset-4">
                      Resend OTP
                    </button>
                  )}
                  
                  <button 
                    onClick={() => setStep('phone')}
                    className="flex items-center gap-2 text-xs font-black text-zinc-400 uppercase tracking-widest hover:text-zinc-900 transition-colors"
                  >
                    <ChevronLeft size={14} /> Change Number
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Auth;
