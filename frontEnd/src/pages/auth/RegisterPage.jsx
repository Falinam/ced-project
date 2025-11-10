import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import { toast } from 'react-toastify';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    course: '',
    stream: '',
    collegeCode: '',
    collegeName: '',
    district: '',
    hasCompany: false,
  });
  const [companyData, setCompanyData] = useState({
    name: '',
    type: '',
    description: '',
    fundsRaised: ''
  });
  const [profilePicture, setProfilePicture] = useState('');
  const [otpData, setOtpData] = useState({ temp_userId: null, otp: '' });
  const [isOtpStep, setIsOtpStep] = useState(false);
  const { register, verifyOtp } = useContext(AuthContext);

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleCompanyChange = (e) => {
    const { name, value } = e.target;
    setCompanyData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        toast.error("File size should not exceed 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result); // Base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  const onRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!formData.stream) {
      toast.error('Please select a stream.');
      return;
    }
    
    const submissionData = { ...formData, profilePicture };
    if (formData.hasCompany) {
      if (!companyData.name || !companyData.type) {
        toast.error("Please fill in the required Company Name and Type.");
        return;
      }
      submissionData.company = companyData;
    }

    const result = await register(submissionData);
    if (result.success) {
      setOtpData({ ...otpData, temp_userId: result.data.temp_userId });
      setIsOtpStep(true);
    }
  };
  
  const onOtpSubmit = (e) => {
    e.preventDefault();
    verifyOtp(otpData);
  };

  return (
    <div className="auth-page">
      {isOtpStep && (
        <div className="overlay">
          <div className="overlay-content">
            <h3>Verify Your Account</h3>
            <p>An OTP has been sent to your email.</p>
            <form onSubmit={onOtpSubmit} className="form-container" style={{boxShadow: 'none'}}>
              <div className="mb-3">
                <label className="form-label">Enter OTP</label>
                <input className="form-control" type="text" value={otpData.otp} onChange={(e) => setOtpData({...otpData, otp: e.target.value})} maxLength="6" required />
              </div>
              <button type="submit" className="btn btn-primary">Verify</button>
            </form>
          </div>
        </div>
      )}

      <div className="form-container">
        <h2>Create Student Account</h2>
        <form onSubmit={onRegisterSubmit}>
          <div className="mb-3">
            <label className="form-label">Profile Picture</label>
            <input className="form-control" type="file" name="profilePicture" accept="image/*" onChange={handleFileChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input className="form-control" type="email" name="email" value={formData.email} onChange={handleFormChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" name="password" value={formData.password} onChange={handleFormChange} required minLength="6" />
          </div>
          <div className="mb-3">
            <label className="form-label">Course</label>
            <input className="form-control" type="text" name="course" value={formData.course} onChange={handleFormChange} required placeholder="e.g., B.E CSE, B.Sc Physics" />
          </div>
          <div className="mb-3">
            <label className="form-label">Stream</label>
            <select className="form-select" name="stream" value={formData.stream} onChange={handleFormChange} required>
              <option value="">-- Select a Stream --</option>
              <option value="Engineering">Engineering</option>
              <option value="Arts">Arts</option>
              <option value="Management">Management</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">College Name</label>
            <input className="form-control" type="text" name="collegeName" value={formData.collegeName} onChange={handleFormChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">College Code</label>
            <input className="form-control" type="text" name="collegeCode" value={formData.collegeCode} onChange={handleFormChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">District</label>
            <input className="form-control" type="text" name="district" value={formData.district} onChange={handleFormChange} required />
          </div>
          <hr style={{margin: '20px 0'}} />
          <div className="mb-3 form-check">
            <input className="form-check-input" type="checkbox" name="hasCompany" checked={formData.hasCompany} onChange={handleFormChange} id="hasCompanyCheck" />
            <label className="form-check-label" htmlFor="hasCompanyCheck"> I have a registered company</label>
          </div>
          {formData.hasCompany && (
            <div className="company-details">
              <h4>Company Details</h4>
              <div className="mb-3">
                <label className="form-label">Company Name</label>
                <input className="form-control" type="text" name="name" value={companyData.name} onChange={handleCompanyChange} />
              </div>
              <div className="mb-3">
                <label className="form-label">Company Type</label>
                <select className="form-select" name="type" value={companyData.type} onChange={handleCompanyChange}>
                  <option value="">-- Select Type --</option>
                  <option value="Proprietorship">Proprietorship</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Private Limited">Private Limited</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Company Short Description</label>
                <textarea className="form-control" name="description" value={companyData.description} onChange={handleCompanyChange} rows="3"></textarea>
              </div>
              <div className="mb-3">
                <label className="form-label">Raised Funds (in INR)</label>
                <input className="form-control" type="number" name="fundsRaised" value={companyData.fundsRaised} onChange={handleCompanyChange} />
              </div>
            </div>
          )}
          <button type="submit" className="btn btn-primary w-100">Register</button>
        </form>
        <p className="text-center" style={{ marginTop: '20px' }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;