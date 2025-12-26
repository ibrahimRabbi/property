'use client'
import React, { useEffect, useState } from 'react';
import { ChevronDown, SquarePen } from 'lucide-react';
import { useGetMyProfileQuery, useUpdateProfileMutation } from '@/redux/baseApi';
import toast from 'react-hot-toast';
import PasswordModal from './ChangePassword';


export default function AgentProfileEditForm() {
  const [isEditing, setIsEditing] = useState(false);
  const { data, isLoading } = useGetMyProfileQuery({});
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  const [modalVisible, setModalVisible] = useState(false);

 
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    name:'',
    address: '',
    companyName: '',
    licenseNo: '',
    phone: ''
  });

   
   
  const splitFullName = (fullName: string) => {
    if (!fullName) return { firstName: '', lastName: '' };
    const trimmedName = fullName.trim();
    if (!trimmedName) return { firstName: '', lastName: '' };

    // Split by one or more whitespace characters and filter out empty strings
    const nameParts = trimmedName.split(/\s+/).filter(part => part.length > 0);
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';
    return { firstName, lastName };
  };

  // Update formData when API data is loaded
  useEffect(() => {
    if (data?.data) {
      const { firstName, lastName } = splitFullName(data?.data?.name);
      setFormData({
        firstName,
        lastName,
        name : data.data.name,
        address: data.data.address || '',
        companyName: data.data.companyName || '',
        licenseNo: data.data.licenseNo || '',
        phone: data.data.phone || ''
      });
    }
  }, [data]);



  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const toggleEdit = () => setIsEditing(!isEditing);

  const handleSaveChanges = async () => {
    try {
      // Combine firstName and lastName back into the name field
      const updatedFormData = {
        ...formData,
        name: `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim()
      };

      const result = await updateProfile(updatedFormData).unwrap();
      if (result?.code === 200) {
        setIsEditing(false);

        toast.success('Profile updated successfully!');
      }

    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to update profile. Please try again.');
    }
  };

  const handleCancel = () => {
    // Reset form data to original values from API
    if (data?.data) {
       const { firstName, lastName } = splitFullName(data?.data?.name);
       setFormData({
        firstName,
        lastName,
        name : data.data.name,
        address: data.data.address || '',
        companyName: data.data.companyName || '',
        licenseNo: data.data.licenseNo || '',
        phone: data.data.phone || ''
      });
    }
    setIsEditing(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-base md:text-lg text-gray-600">Loading profile...</div>
      </div>
    );
  }


  return (
    <div className="bg-white p-4 sm:p-6 md:p-8 max-w-2xl mx-auto rounded-xl sm:rounded-2xl border-2 border-green-300 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-6 sm:mb-8">
        {/* Profile Section */}
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="relative">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
              <img
                src={data?.data?.profileImage || "https://res.cloudinary.com/dymnrefpr/image/upload/v1757822614/qzvkz2mczodyvwasqtlk.jpg"}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <button
              onClick={toggleEdit}
              className="absolute cursor-pointer -bottom-0 -right-2 w-7 h-7 sm:w-8 sm:h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center hover:bg-green-600 transition active:scale-95"
              title="Edit Profile"
            >
              <SquarePen className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Change Password Button */}
        <button onClick={() => setModalVisible(true)} className="bg-green-600 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium hover:bg-green-700 transition-colors active:scale-95 w-full sm:w-auto">
          Change Password
        </button>
      </div>

      {/* Form Fields */}
      <div className="space-y-4 sm:space-y-5">
        {[
          { label: 'First Name', name: 'firstName', placeholder: 'Enter your First name' },
          { label: 'Last Name', name: 'lastName', placeholder: 'Enter your Last name' },
          { label: 'Address', name: 'address', placeholder: 'Enter your address' },
          { label: 'Agency / Company Name', name: 'companyName', placeholder: 'Enter your agency or company name' },
          { label: 'License Number', name: 'licenseNo', placeholder: 'Enter your license number' },
        ].map((field) => (
          <div key={field.name}>
            <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
              {field.label}
            </label>
            <input
              type="text"
              name={field.name}
              value={(formData as any)[field.name]}
              onChange={handleChange}
              readOnly={!isEditing}
              placeholder={field.placeholder}
              className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm border border-gray-300 ${!isEditing
                ? 'bg-gray-50 text-gray-600 cursor-not-allowed'
                : 'bg-white text-gray-800'
                } focus:outline-none focus:ring-0 focus:border-gray-300 transition-colors`}
            />
          </div>
        ))}

        {/* Contact Number */}
        <div>
          <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
            Contact Number
          </label>
          <div className="flex gap-2">
           
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              readOnly={!isEditing}
              placeholder="Enter contact number"
              className={`flex-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm border border-gray-300 ${!isEditing
                ? 'bg-gray-50 text-gray-600 cursor-not-allowed'
                : 'bg-white text-gray-800'
                } focus:outline-none focus:ring-0 focus:border-gray-300 transition-colors`}
            />
          </div>
        </div>
      </div>

      {/* Save and Cancel buttons when editing */}
      {isEditing && (
        <div className="mt-6 sm:mt-8 flex justify-end gap-3">
          <button
            onClick={handleCancel}
            disabled={isUpdating}
            className="bg-gray-200 text-gray-700 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium hover:bg-gray-300 transition-colors active:scale-95 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={handleSaveChanges}
            disabled={isUpdating}
            className="bg-green-600 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium hover:bg-green-700 transition-colors active:scale-95 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isUpdating ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </button>
        </div>
      )}
      <PasswordModal visible={modalVisible} setVisible={setModalVisible} />
    </div>
  );
}