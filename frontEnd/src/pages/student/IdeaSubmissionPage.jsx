import React, { useState } from 'react';
import api from '../../api/axiosConfig';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const IdeaSubmissionPage = () => {
  const [formData, setFormData] = useState({
    projectTitle: '',
    description: '',
    supportNeeded: '',
    category: '',
    categoryOther: '',
    trlLevel: '1',
    isWomanLed: false,
    hasWomanInTeam: false,
    isFromTier2or3: false,
    productLink: '',
    isTeam: false,
    teamMemberUserIds: '',
  });
  const [proposalFile, setProposalFile] = useState(null);
  const [showTrlModal, setShowTrlModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleFileChange = (e) => {
    setProposalFile(e.target.files[0]);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    // Validate required fields
    if (!formData.projectTitle.trim()) {
      toast.error('Project title is required');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Description is required');
      return;
    }
    if (!formData.supportNeeded) {
      toast.error('Support needed is required');
      return;
    }
    if (!formData.category) {
      toast.error('Category is required');
      return;
    }
    if (formData.category === 'Other' && !formData.categoryOther.trim()) {
      toast.error('Please specify the category');
      return;
    }
    
    setIsSubmitting(true);
    
    const data = new FormData();
    
    // Append all form fields to FormData object with proper conversion
    data.append('projectTitle', formData.projectTitle);
    data.append('description', formData.description);
    data.append('supportNeeded', formData.supportNeeded);
    data.append('category', formData.category);
    data.append('trlLevel', parseInt(formData.trlLevel));
    data.append('isWomanLed', formData.isWomanLed.toString());
    data.append('hasWomanInTeam', formData.hasWomanInTeam.toString());
    data.append('isFromTier2or3', formData.isFromTier2or3.toString());
    data.append('isTeam', formData.isTeam.toString());
    data.append('productLink', formData.productLink || '');
    data.append('teamMemberUserIds', formData.teamMemberUserIds || '');
    
    if (formData.category === 'Other' && formData.categoryOther) {
      data.append('categoryOther', formData.categoryOther);
    }
    
    if (proposalFile) {
      data.append('proposal', proposalFile);
    }

    try {
      console.log('Submitting form data:', Object.fromEntries(data.entries()));
      const response = await api.post('/ideas', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      console.log('Success response:', response.data);
      
      // Show detailed success message with idea ID
      const ideaId = response.data.ideaId || 'N/A';
      toast.success(`🎉 Idea submitted successfully! Your Idea ID: ${ideaId}. It will appear in the admin dashboard shortly.`);
      
      // Reset form
      setFormData({
        projectTitle: '',
        description: '',
        supportNeeded: '',
        category: '',
        categoryOther: '',
        trlLevel: '1',
        isWomanLed: false,
        hasWomanInTeam: false,
        isFromTier2or3: false,
        productLink: '',
        isTeam: false,
        teamMemberUserIds: '',
      });
      setProposalFile(null);
      
      // Navigate to profile after a short delay
      setTimeout(() => {
      navigate('/profile');
      }, 2000);
      
    } catch (error) {
      console.error('Submission error:', error);
      console.error('Error response:', error.response);
      console.error('Error data:', error.response?.data);
      
      let errorMessage = 'Failed to submit idea';
      
      // Handle different error types
      if (error.userMessage) {
        errorMessage = error.userMessage;
      } else if (error.response?.data) {
        if (typeof error.response.data === 'string') {
          errorMessage = error.response.data;
        } else if (error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (error.response.data.error) {
          errorMessage = error.response.data.error;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      // Ensure we have a string, not an object
      if (typeof errorMessage !== 'string') {
        errorMessage = 'Failed to submit idea';
      }
      
      toast.error(`❌ ${errorMessage}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="idea-submission-page">
      {showTrlModal && (
        <div className="overlay" onClick={() => setShowTrlModal(false)}>
          <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
            <img src="/trl-levels.png" alt="TRL Levels Explained" style={{maxWidth: '90vw', maxHeight: '90vh'}}/>
            <p>Image showing TRL Levels (put your image in the `/public` folder)</p>
          </div>
        </div>
      )}
      
      <div className="idea-header">
        <div className="idea-icon">💡</div>
        <h1>Submit Your Innovation</h1>
        <p className="idea-subtitle">Share your groundbreaking idea and take the first step towards making it a reality</p>
      </div>

      <div className="idea-form-container">
        <form onSubmit={onSubmit} className="idea-form">
          
          {/* Basic Information Section */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">📝</div>
              <h3>Basic Information</h3>
            </div>
            
            <div className="form-row">
        <div className="form-group">
                <label>🎯 Project Title</label>
                <input 
                  type="text" 
                  name="projectTitle" 
                  value={formData.projectTitle} 
                  onChange={handleChange} 
                  placeholder="Enter your innovative project title"
                  required 
                />
              </div>
        </div>

            <div className="form-row">
        <div className="form-group">
                <label>📄 Description</label>
                <textarea 
                  name="description" 
                  value={formData.description} 
                  onChange={handleChange} 
                  placeholder="Describe your idea, its impact, and how it solves a problem..."
                  required 
                  rows="6"
                ></textarea>
              </div>
            </div>
          </div>

          {/* Category & Support Section */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">🏷️</div>
              <h3>Category & Support</h3>
        </div>
            
            <div className="form-row">
        <div className="form-group">
                <label>🎯 Support Needed</label>
          <select name="supportNeeded" value={formData.supportNeeded} onChange={handleChange} required>
                  <option value="">-- Select Support Type --</option>
                  <option value="Funding">💰 Funding</option>
                  <option value="Mentorship">👥 Mentorship</option>
                  <option value="Lab Access">🔬 Lab Access</option>
                  <option value="Legal & IP">⚖️ Legal & IP</option>
                  <option value="Other">🔧 Other</option>
          </select>
        </div>
              
        <div className="form-group">
                <label>📂 Category</label>
          <select name="category" value={formData.category} onChange={handleChange} required>
                  <option value="">-- Select Category --</option>
                  <option value="Ed-Tech">🎓 Ed-Tech</option>
                  <option value="Agri-Tech">🌱 Agri-Tech</option>
                  <option value="Food-Tech">🍎 Food-Tech</option>
                  <option value="AI/ML">🤖 AI/ML</option>
                  <option value="Fin-Tech">💳 Fin-Tech</option>
                  <option value="Health-Tech">🏥 Health-Tech</option>
                  <option value="Other">🔧 Other</option>
          </select>
        </div>
            </div>

        {formData.category === 'Other' && (
              <div className="form-row">
          <div className="form-group">
                  <label>✏️ Specify Category</label>
                  <input 
                    type="text" 
                    name="categoryOther" 
                    value={formData.categoryOther} 
                    onChange={handleChange} 
                    placeholder="Please specify your category"
                    required 
                  />
                </div>
              </div>
            )}
          </div>

          {/* File Upload Section */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">📎</div>
              <h3>Documentation</h3>
            </div>
            
            <div className="file-upload-container">
              <label>📄 Proposal Document</label>
              <div className="file-upload-area">
                <input 
                  type="file" 
                  name="proposal" 
                  onChange={handleFileChange} 
                  accept=".pdf,.ppt,.pptx" 
                  id="proposal-upload"
                  className="file-input"
                />
                <label htmlFor="proposal-upload" className="file-upload-label">
                  <div className="upload-icon">📁</div>
                  <div className="upload-text">
                    <span className="upload-title">Choose your proposal file</span>
                    <span className="upload-subtitle">PDF or PPT, max 5MB</span>
                  </div>
                </label>
                {proposalFile && (
                  <div className="file-selected">
                    <span className="file-name">📄 {proposalFile.name}</span>
                    <span className="file-size">({(proposalFile.size / 1024 / 1024).toFixed(2)} MB)</span>
          </div>
        )}
              </div>
        </div>

            <div className="form-row">
        <div className="form-group">
          <label>
                  🔬 TRL Level 
                  <button 
                    type="button"
                    onClick={() => setShowTrlModal(true)} 
                    className="info-button"
                  >
                    ℹ️
                  </button>
          </label>
          <select name="trlLevel" value={formData.trlLevel} onChange={handleChange} required>
                  {[...Array(7).keys()].map(i => <option key={i+1} value={i+1}>Level {i+1}</option>)}
          </select>
        </div>
              
        <div className="form-group">
                <label>🔗 Product Link</label>
                <input 
                  type="url" 
                  name="productLink" 
                  value={formData.productLink} 
                  onChange={handleChange} 
                  placeholder="https://drive.google.com/..." 
                />
              </div>
            </div>
          </div>

          {/* Team & Demographics Section */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">👥</div>
              <h3>Team & Demographics</h3>
            </div>
            
            <div className="checkbox-group">
              <div className="checkbox-item">
                <input type="checkbox" name="isWomanLed" checked={formData.isWomanLed} onChange={handleChange} id="isWomanLed"/>
                <label htmlFor="isWomanLed">
                  <span className="checkbox-icon">👩‍💼</span>
                  <span className="checkbox-text">This is a woman-led startup</span>
                </label>
              </div>
              
              <div className="checkbox-item">
                <input type="checkbox" name="hasWomanInTeam" checked={formData.hasWomanInTeam} onChange={handleChange} id="hasWomanInTeam"/>
                <label htmlFor="hasWomanInTeam">
                  <span className="checkbox-icon">👩‍🔬</span>
                  <span className="checkbox-text">A woman is part of the team</span>
                </label>
              </div>
              
              <div className="checkbox-item">
                <input type="checkbox" name="isFromTier2or3" checked={formData.isFromTier2or3} onChange={handleChange} id="isFromTier2or3"/>
                <label htmlFor="isFromTier2or3">
                  <span className="checkbox-icon">🏙️</span>
                  <span className="checkbox-text">Founder from Tier 2 or Tier 3 city</span>
                </label>
        </div>
              
              <div className="checkbox-item">
                <input type="checkbox" name="isTeam" checked={formData.isTeam} onChange={handleChange} id="isTeam"/>
                <label htmlFor="isTeam">
                  <span className="checkbox-icon">🤝</span>
                  <span className="checkbox-text">This is a team project</span>
                </label>
        </div>
        </div>

        {formData.isTeam && (
              <div className="form-row">
          <div className="form-group">
                  <label>👥 Team Members</label>
                  <input 
                    type="text" 
                    name="teamMemberUserIds" 
                    value={formData.teamMemberUserIds} 
                    onChange={handleChange} 
                    placeholder="Enter user IDs separated by commas (e.g., CED0002, CED0003)" 
                  />
                </div>
          </div>
        )}
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-button" disabled={isSubmitting}>
              <span className="submit-icon">{isSubmitting ? '⏳' : '🚀'}</span>
              <span>{isSubmitting ? 'Submitting...' : 'Submit Innovation'}</span>
            </button>
          </div>
      </form>
      </div>
    </div>
  );
};

export default IdeaSubmissionPage;