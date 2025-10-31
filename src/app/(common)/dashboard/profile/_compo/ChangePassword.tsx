import React, { useState } from 'react';
import { Modal, Input, Button, message } from 'antd';
import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import './change.css';
import { useChangePasswordMutation } from '@/redux/baseApi';
import toast from 'react-hot-toast';

interface FormData {
  currentPassword: string;
  password: string;
  confirmPassword: string;
}

interface Errors {
  currentPassword?: string;
  password?: string;
  confirmPassword?: string;
}

interface PasswordModalProps {
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ visible, setVisible }) => {
  const [formData, setFormData] = useState<FormData>({
    currentPassword: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [changePassword] = useChangePasswordMutation();

  const handleChange =
    (field: keyof FormData) =>
      (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [field]: e.target.value });
        // clear error as user types
        if (errors[field]) setErrors({ ...errors, [field]: undefined });
      };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};
    const { currentPassword, password, confirmPassword } = formData;

    if (!currentPassword) newErrors.currentPassword = 'Old password is required';
    if (!password) {
      newErrors.password = 'New password is required';
    } else if (password.length < 8 || password.length > 16) {
      newErrors.password = 'Password must be between 8 and 16 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password';
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    try {
      setSubmitting(true);
      const changing = await changePassword(formData).unwrap();
      console.log(changing);
      if (changing?.code === 200) {
        toast.success('Password updated successfully');
        setVisible(false);
        setFormData({ currentPassword: '', password: '', confirmPassword: '' });
        setErrors({});
      }

    } catch (err: any) {
      toast.error(err?.data?.message || 'Failed to update password');
      setSubmitting(false);
    }
  };

  return (
    <Modal
      title="Change Password"
      visible={visible}           // keep 'visible' if you’re on AntD v4
      onCancel={() => setVisible(false)}
      footer={null}
      centered
      destroyOnClose
      width="min(95vw, 520px)"    // responsive: fits small screens, caps on desktop
      bodyStyle={{ padding: 20, fontFamily: 'Arial, sans-serif' }}
      className="password-modal"
    >
      <p className="text-sm text-gray-600 mb-6">
        Your password must be 8–16 characters long.
      </p>

      <div className="input-fields space-y-5">
        {/* Old Password */}
        <div className="input-field">
          <label className="input-label">Enter Old Password</label>
          <Input.Password
            placeholder="must be 8 characters"
            value={formData.currentPassword}
            onChange={handleChange('currentPassword')}
            status={errors.currentPassword ? 'error' : undefined}
            iconRender={(v) => (v ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
            onPressEnter={handleSubmit}
          />
          {errors.currentPassword && (
            <div className="error-text text-red-500 text-sm">
              {errors.currentPassword}
            </div>
          )}
        </div>

        {/* New Password */}
        <div className="input-field">
          <label className="input-label">Enter New Password</label>
          <Input.Password
            placeholder="must be 8 characters"
            value={formData.password}
            onChange={handleChange('password')}
            status={errors.password ? 'error' : undefined}
            iconRender={(v) => (v ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
            onPressEnter={handleSubmit}
          />
          {errors.password && (
            <div className="error-text text-red-500 text-sm">
              {errors.password}
            </div>
          )}
        </div>

        {/* Confirm New Password */}
        <div className="input-field">
          <label className="input-label">Re-write New Password</label>
          <Input.Password
            placeholder="must be 8 characters"
            value={formData.confirmPassword}
            onChange={handleChange('confirmPassword')}
            status={errors.confirmPassword ? 'error' : undefined}
            iconRender={(v) => (v ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
            onPressEnter={handleSubmit}
          />
          {errors.confirmPassword && (
            <div className="error-text text-red-500 text-sm">
              {errors.confirmPassword}
            </div>
          )}
        </div>

        <Button
          type="primary"
          block
          onClick={handleSubmit}
          loading={submitting}
          className="update-btn"
          style={{
            backgroundColor: '#4CAF50',
            borderColor: '#4CAF50',
            cursor: 'pointer',
            color: 'white',
            fontWeight: 'bold',
            padding: '12px 0',
            borderRadius: 8,
            marginTop: 20,
          }}
        >
          Update Password
        </Button>
      </div>
    </Modal>
  );
};

export default PasswordModal;
