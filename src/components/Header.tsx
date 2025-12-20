import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '@assets/IRU_Voyage_1765463194437.png';
import './Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src={logo} alt="IRU Voyage" />
          <span>IRU Voyage</span>
        </Link>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/listings" className="nav-link" onClick={() => setIsMenuOpen(false)}>Explore</Link>
          <Link 
            to="/experiences" 
            className="nav-link" 
            onClick={() => setIsMenuOpen(false)}
          >
            Experiences
          </Link>
          <Link to="/visit-rwanda" className="nav-link" onClick={() => setIsMenuOpen(false)}>Visit Rwanda</Link>
        </nav>

        <div className="header-actions">
          <button className="host-btn" onClick={() => navigate('/host-onboarding')}>Become a Host</button>
          <button className="icon-btn">
            <Globe size={18} />
          </button>
          
          <div className="user-menu-wrapper">
            <button 
              className="user-menu-btn"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            >
              <Menu size={18} />
              <div className="user-avatar">
                {user?.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={`${user.firstName} ${user.lastName}`}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }}
                  />
                ) : (
                  <User size={18} />
                )}
              </div>
            </button>

            {isUserMenuOpen && (
              <div className="user-dropdown">
                {!user && (
                  <>
                    <button onClick={() => { navigate('/login'); setIsUserMenuOpen(false); }}>
                      Log in
                    </button>
                    <button onClick={() => { navigate('/signup'); setIsUserMenuOpen(false); }}>
                      Sign up
                    </button>
                    <div className="dropdown-divider"></div>
                  </>
                )}
                {user && (
                  <>
                    <div className="user-info-header">
                      <div className="user-avatar-large">
                        {user.avatar ? (
                          <img src={user.avatar} alt={user.firstName} />
                        ) : (
                          <User size={24} />
                        )}
                      </div>
                      <div className="user-details">
                        <div className="user-name-row">
                          <span className="user-name">{user.firstName} {user.lastName}</span>
                          <span className={`user-role-badge role-${user.role.toLowerCase()}`}>
                            {user.role}
                          </span>
                        </div>
                        <span className="user-email">{user.email}</span>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    <button onClick={() => { navigate('/dashboard'); setIsUserMenuOpen(false); }}>
                      Dashboard
                    </button>
                    <button onClick={() => { navigate('/dashboard/reservations'); setIsUserMenuOpen(false); }}>
                      My Reservations
                    </button>
                    <button onClick={() => { navigate('/dashboard/wishlist'); setIsUserMenuOpen(false); }}>
                      Wishlist
                    </button>
                    <button onClick={() => { navigate('/dashboard/messages'); setIsUserMenuOpen(false); }}>
                      Messages
                    </button>
                    {(user.role === 'HOST' || user.roles?.includes('HOST')) && (
                      <>
                        <div className="dropdown-divider"></div>
                        <button onClick={() => { navigate('/dashboard/listings'); setIsUserMenuOpen(false); }}>
                          My Listings
                        </button>
                        <button onClick={() => { navigate('/dashboard/earnings'); setIsUserMenuOpen(false); }}>
                          Earnings
                        </button>
                        <button onClick={() => { navigate('/dashboard/reviews'); setIsUserMenuOpen(false); }}>
                          Reviews
                        </button>
                      </>
                    )}
                    {(user.role === 'ADMIN' || user.roles?.includes('ADMIN')) && (
                      <>
                        <div className="dropdown-divider"></div>
                        <button onClick={() => { navigate('/admin'); setIsUserMenuOpen(false); }}>
                          Admin Dashboard
                        </button>
                      </>
                    )}
                    <div className="dropdown-divider"></div>
                    <button onClick={handleLogout}>
                      Log out
                    </button>
                  </>
                )}
                {!user && (
                  <>
                    <button onClick={() => { navigate('/host-onboarding'); setIsUserMenuOpen(false); }}>
                      Host your home
                    </button>
                    <button onClick={() => { navigate('/pricing'); setIsUserMenuOpen(false); }}>
                      Advertise with us
                    </button>
                    <button onClick={() => { navigate('/help'); setIsUserMenuOpen(false); }}>
                      Help Center
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isExperienceModalOpen && (
        <div className="experience-modal-overlay" onClick={() => setIsExperienceModalOpen(false)}>
          <div className="experience-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close-btn"
              onClick={() => setIsExperienceModalOpen(false)}
            >
              <X size={24} />
            </button>
            
            <div className="experience-modal-content">
              <h2>Unique Experiences in Rwanda</h2>
              <p className="subtitle">Discover unforgettable moments with IRU Voyage</p>
              
              <div className="experiences-grid">
                <div className="experience-card">
                  <div className="experience-image" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}></div>
                  <h3>Mountain Trekking</h3>
                  <p>Experience the breathtaking Volcanoes National Park with guided mountain hiking adventures.</p>
                </div>

                <div className="experience-card">
                  <div className="experience-image" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}></div>
                  <h3>Wildlife Safari</h3>
                  <p>Encounter the Big Five and countless other species in Rwanda's pristine national parks.</p>
                </div>

                <div className="experience-card">
                  <div className="experience-image" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}></div>
                  <h3>Lake Adventures</h3>
                  <p>Discover serene lake landscapes with kayaking, fishing, and scenic boat tours.</p>
                </div>

                <div className="experience-card">
                  <div className="experience-image" style={{background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}></div>
                  <h3>Cultural Immersion</h3>
                  <p>Connect with local communities and experience traditional Rwandan culture firsthand.</p>
                </div>

                <div className="experience-card">
                  <div className="experience-image" style={{background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'}}></div>
                  <h3>Luxury Retreats</h3>
                  <p>Relax in exclusive resort experiences combining comfort with natural beauty.</p>
                </div>

                <div className="experience-card">
                  <div className="experience-image" style={{background: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'}}></div>
                  <h3>Adventure Sports</h3>
                  <p>Thrill-seekers enjoy zip-lining, rock climbing, and extreme water sports.</p>
                </div>
              </div>

              <button 
                className="explore-experiences-btn"
                onClick={() => {
                  setIsExperienceModalOpen(false);
                  navigate('/experiences');
                }}
              >
                Explore All Experiences
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
