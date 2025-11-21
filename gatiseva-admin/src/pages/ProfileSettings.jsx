import React, { useState } from 'react';
import { User, Mail, Phone, Lock, MapPin, Camera, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileSettings = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: ''
  });
  const [profileImage, setProfileImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfileImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    // 🌅 Soft Sunrise Gradient coming from RIGHT corner
    <div className="min-h-screen p-4 md:p-8 relative overflow-hidden bg-gradient-to-bl from-amber-200 via-red-400 to-orange-700">

      {/* ☀️ Radial sunlight glow coming from TOP-RIGHT corner */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.9),rgba(255,200,120,0.4),rgba(255,160,60,0.1)transparent)]"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex items-center mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="mr-4 p-2 rounded-full hover:bg-white/30 backdrop-blur-sm transition-all"
          >
            <ArrowLeft className="h-5 w-5 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Profile Settings</h1>
        </div>

        {/* 🌈 Card with soft glass effect */}
        <div className="bg-white/20  rounded-xl shadow-xl p-6 md:p-8">
          <form onSubmit={handleSubmit}>
            {/* Profile Photo Upload */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative mb-4">
                <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border-2 border-gray-200">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="h-16 w-16 text-gray-400" />
                  )}
                </div>
                <label 
                  htmlFor="profileImage" 
                  className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md cursor-pointer hover:bg-gray-50"
                >
                  <Camera className="h-5 w-5 text-gray-600" />
                  <input 
                    id="profileImage" 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleImageChange}
                  />
                </label>
              </div>
              <p className="text-sm text-gray-500">Click on the camera to change your profile photo</p>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { id: 'firstName', label: 'First Name', icon: <User />, placeholder: 'Enter your first name' },
                { id: 'lastName', label: 'Last Name', icon: <User />, placeholder: 'Enter your last name' },
                { id: 'phoneNumber', label: 'Phone Number', icon: <Phone />, placeholder: 'Enter your phone number' },
                { id: 'email', label: 'Email Address', icon: <Mail />, placeholder: 'Enter your email address' },
                { id: 'password', label: 'Password', icon: <Lock />, placeholder: 'Enter new password' },
                { id: 'confirmPassword', label: 'Confirm Password', icon: <Lock />, placeholder: 'Confirm your password' }
              ].map((field) => (
                <div key={field.id} className="space-y-2">
                  <label htmlFor={field.id} className="block text-sm font-medium text-gray-700">
                    {field.label}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      {field.icon}
                    </div>
                    <input
                      type={field.id.includes('password') ? 'password' : field.id.includes('email') ? 'email' : 'text'}
                      id={field.id}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      placeholder={field.placeholder}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Address Field */}
            <div className="mt-6 space-y-2">
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                Address
              </label>
              <div className="relative">
                <div className="absolute top-3 left-3 text-gray-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Enter your full address"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="mt-8">
              <button
                type="submit"
                className="w-full md:w-auto px-6 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
