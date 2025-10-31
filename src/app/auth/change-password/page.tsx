'use client';

import { useState } from 'react';

interface PasswordInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  showPassword: boolean;
  toggleShow: () => void;
}

interface FormData {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface FormErrors {
  oldPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

interface ShowPasswords {
  old: boolean;
  new: boolean;
  confirm: boolean;
}

const PasswordInput = ({ label, placeholder, value, onChange, error, showPassword, toggleShow }: PasswordInputProps) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <div className="relative">
      <input
        type={showPassword ? 'text' : 'password'}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
      />
      <button
        type="button"
        onClick={toggleShow}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {showPassword ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
          )}
        </svg>
      </button>
    </div>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

export default function ChangePasswordModal() {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [showPasswords, setShowPasswords] = useState<ShowPasswords>({ old: false, new: false, confirm: false });
  const [formData, setFormData] = useState<FormData>({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.oldPassword) {
      newErrors.oldPassword = 'Old password is required';
    } else if (formData.oldPassword.length < 8) {
      newErrors.oldPassword = 'Must be at least 8 characters';
    } else if (formData.oldPassword.length > 16) {
      newErrors.oldPassword = 'Must be at most 16 characters';
    }

    if (!formData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = 'Must be at least 8 characters';
    } else if (formData.newPassword.length > 16) {
      newErrors.newPassword = 'Must be at most 16 characters';
    } else if (formData.newPassword === formData.oldPassword) {
      newErrors.newPassword = 'New password must be different';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.confirmPassword !== formData.newPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (): void => {
    if (validateForm()) {
      console.log('Password update submitted:', formData);
      setShowModal(false);
      setFormData({ oldPassword: '', newPassword: '', confirmPassword: '' });
      setErrors({});
    }
  };

  const handleChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>): void => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const togglePassword = (field: keyof ShowPasswords): void => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  return ( 
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="flex items-center gap-3 p-6 border-b">
              <button onClick={() => setShowModal(false)} className="text-gray-600 hover:text-gray-800">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="text-xl font-semibold text-gray-900">Change Password</h2>
            </div>

            <div className="p-6">
              <p className="text-sm text-gray-600 mb-6">Your password must be 8-16 character long.</p>

              <div>
                <PasswordInput
                  label="Enter Old Password"
                  placeholder="must be 8 characters"
                  value={formData.oldPassword}
                  onChange={handleChange('oldPassword')}
                  error={errors.oldPassword}
                  showPassword={showPasswords.old}
                  toggleShow={() => togglePassword('old')}
                />

                <PasswordInput
                  label="Enter New Password"
                  placeholder="must be 8 characters"
                  value={formData.newPassword}
                  onChange={handleChange('newPassword')}
                  error={errors.newPassword}
                  showPassword={showPasswords.new}
                  toggleShow={() => togglePassword('new')}
                />

                <PasswordInput
                  label="Re-write New Password"
                  placeholder="must be 8 characters"
                  value={formData.confirmPassword}
                  onChange={handleChange('confirmPassword')}
                  error={errors.confirmPassword}
                  showPassword={showPasswords.confirm}
                  toggleShow={() => togglePassword('confirm')}
                />

                <button
                  onClick={handleSubmit}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-lg transition-colors mt-2"
                >
                  Update Password
                </button>
              </div>
            </div>
          </div>
        </div>
  );
}