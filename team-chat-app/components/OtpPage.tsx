import React, { useState, useRef, useEffect } from 'react';

interface OtpPageProps {
  onOtpSuccess: () => void;
  phoneNumber: string;
}

const OTP_LENGTH = 4;

const OtpPage: React.FC<OtpPageProps> = ({ onOtpSuccess, phoneNumber }) => {
  const [otp, setOtp] = useState<string[]>(new Array(OTP_LENGTH).fill(''));
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value) {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join('');
    // Mock OTP verification. In a real app, this would be an API call.
    // We are just checking if it's filled.
    if (enteredOtp.length === OTP_LENGTH) {
      setError('');
      console.log('OTP Verified:', enteredOtp);
      onOtpSuccess();
    } else {
      setError('Please enter a valid OTP.');
    }
  };

  return (
    <div className="bg-slate-800 p-8 rounded-xl shadow-2xl w-full animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-2 text-white">Verify Your Phone</h2>
      <p className="text-center text-slate-400 mb-8">
        Enter the code sent to +1 {phoneNumber.slice(0,3)}-{phoneNumber.slice(3,6)}-{phoneNumber.slice(6,10)}
      </p>
      <form onSubmit={handleSubmit}>
        <div className="flex justify-center gap-2 mb-6">
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              value={data}
              maxLength={1}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              // FIX: The ref callback should not return a value. Using a block body `{}` for the arrow function ensures it implicitly returns undefined, which is compatible with the expected void return type.
              ref={(el) => {inputRefs.current[index] = el}}
              className="w-14 h-14 text-center text-2xl font-bold rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          ))}
        </div>
        {error && <p className="text-red-400 text-center mb-4">{error}</p>}
        <button
          type="submit"
          className="w-full bg-primary hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
        >
          Verify Account
        </button>
      </form>
      <p className="text-center text-slate-500 text-sm mt-6">
        Didn't receive code? <a href="#" className="font-medium text-primary hover:underline">Resend</a>
      </p>
    </div>
  );
};

export default OtpPage;