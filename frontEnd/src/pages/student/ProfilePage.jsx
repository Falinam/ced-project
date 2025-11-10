import React, { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import Spinner from '../../components/Spinner';

const ProfilePage = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/user/profile');
        setProfileData(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <Spinner />;
  if (!profileData) return <p>Could not load profile data.</p>;

  const { user, ideas } = profileData;

  return (
    <div className="profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar-section">
          <div className="profile-avatar">
            {user.profilePicture ? (
              <img src={user.profilePicture} alt="Profile" />
            ) : (
              <div className="avatar-placeholder">
                <span className="avatar-icon">👤</span>
              </div>
            )}
          </div>
          <div className="profile-basic-info">
            <h1 className="profile-name">{user.userId}</h1>
            <p className="profile-email">{user.email}</p>
            <div className="profile-badges">
              <span className="badge badge-primary">🎓 Student</span>
              <span className="badge badge-secondary">💡 Innovator</span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Content Grid */}
      <div className="profile-content">
        
        {/* Academic Information Card */}
        <div className="profile-card academic-card">
          <div className="card-header">
            <div className="card-icon">🎓</div>
            <h3>Academic Information</h3>
          </div>
          <div className="card-content">
            <div className="info-grid">
              <div className="info-item">
                <div className="info-icon">📚</div>
                <div className="info-content">
                  <label>Course</label>
                  <span>{user.course}</span>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">🔬</div>
                <div className="info-content">
                  <label>Stream</label>
                  <span>{user.stream}</span>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">🏫</div>
                <div className="info-content">
                  <label>College</label>
                  <span>{user.collegeName} ({user.collegeCode})</span>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div className="info-content">
                  <label>District</label>
                  <span>{user.district}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Information Card (if applicable) */}
        {user.hasCompany && user.company && (
          <div className="profile-card company-card">
            <div className="card-header">
              <div className="card-icon">🏢</div>
              <h3>Company Details</h3>
            </div>
            <div className="card-content">
              <div className="company-info">
                <div className="company-name">{user.company.name}</div>
                <div className="company-type">{user.company.type}</div>
                <div className="company-description">{user.company.description}</div>
                <div className="funds-raised">
                  <span className="funds-label">💰 Funds Raised</span>
                  <span className="funds-amount">₹{user.company.fundsRaised}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Ideas Section */}
        <div className="profile-card ideas-card">
          <div className="card-header">
            <div className="card-icon">💡</div>
            <h3>My Innovation Portfolio</h3>
            <div className="ideas-count">{ideas.length} {ideas.length === 1 ? 'Project' : 'Projects'}</div>
          </div>
          <div className="card-content">
            {ideas.length > 0 ? (
              <div className="ideas-grid">
                {ideas.map(idea => {
                  const isSubmitter = idea.user._id === user._id;
                  return (
                    <div key={idea._id} className="idea-item">
                      <div className="idea-header">
                        <h4 className="idea-title">{idea.projectTitle}</h4>
                        <div className="idea-badges">
                          <span className={`status-badge status-${idea.status.toLowerCase()}`}>
                            {idea.status}
                          </span>
                          <span className={`role-badge ${isSubmitter ? 'submitter' : 'team-member'}`}>
                            {isSubmitter ? '👑 Creator' : '🤝 Team Member'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="idea-meta">
                        <div className="meta-item">
                          <span className="meta-icon">🆔</span>
                          <span className="meta-label">ID:</span>
                          <span className="meta-value">{idea.ideaId}</span>
                        </div>
                        
                        {!isSubmitter && (
                          <div className="meta-item">
                            <span className="meta-icon">👤</span>
                            <span className="meta-label">Creator:</span>
                            <span className="meta-value">{idea.user.userId}</span>
                          </div>
                        )}
                        
                        <div className="meta-item">
                          <span className="meta-icon">🎯</span>
                          <span className="meta-label">Support:</span>
                          <span className="meta-value">{idea.supportNeeded}</span>
                        </div>
                      </div>
                      
                      <div className="idea-description">
                        <p>{idea.description}</p>
                      </div>
                      
                      {idea.adminActions.length > 0 && (
                        <div className="admin-comments">
                          <div className="comments-header">
                            <span className="comments-icon">💬</span>
                            <span className="comments-title">Admin Feedback</span>
                          </div>
                          <div className="comments-list">
                            {idea.adminActions.map((action, i) => (
                              <div key={i} className="comment-item">
                                <div className="comment-date">
                                  {new Date(action.date).toLocaleDateString()}
                                </div>
                                <div className="comment-text">{action.comment}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-ideas">
                <div className="empty-icon">💭</div>
                <h4>No Projects Yet</h4>
                <p>You haven't submitted or joined any innovation projects yet.</p>
                <div className="empty-action">
                  <a href="/submit-idea" className="cta-button">
                    <span>🚀</span>
                    Start Your First Project
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;