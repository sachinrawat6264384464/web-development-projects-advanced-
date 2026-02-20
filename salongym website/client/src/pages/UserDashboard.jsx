import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { plansAPI, membershipAPI } from '../services/api';
import {
    Award, Users, Play, CheckCircle, MessageCircle,
    ArrowRight, Star, Shield, Smartphone, LogIn, Loader2, Calendar, XCircle, Sun, Moon
} from 'lucide-react';
import RegistrationModal from '../components/RegistrationModal';
import AppointmentModal from '../components/AppointmentModal';

const UserDashboard = () => {
    const navigate = useNavigate();
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showAppointmentModal, setShowAppointmentModal] = useState(false);
    const [selectedFooterItem, setSelectedFooterItem] = useState(null);

    const footerContent = {
        'about': {
            title: 'About Us',
            content: 'SalonGym is the premier destination where fitness meets luxury. Founded in 2024, our mission is to provide an integrated wellness experience that takes care of both your physical strength and mental relaxation. Our state-of-the-art facility combines high-end gym equipment with a full-service spa and salon.'
        },
        'stories': {
            title: 'Success Stories',
            content: 'We have helped over 500 members transform their lives. From weight loss journeys to muscle building and stress management, our community is full of inspiring stories. "SalonGym changed my perspective on fitness," says Rahul, a member since day one.'
        },
        'community': {
            title: 'Community',
            content: 'Join a vibrant community of like-minded individuals. We host weekly group classes, wellness workshops, and social events. Our members are our family, and we believe in growing together.'
        },
        'help': {
            title: 'Help Center',
            content: 'Need assistance? Our support team is available 24/7. You can reach out to us via email, phone, or visit our front desk. We offer guidance on membership plans, appointment bookings, and equipment usage.'
        },
        'privacy': {
            title: 'Privacy Policy',
            content: 'Your privacy is paramount. We collect minimal personal data to provide our services. We never share your contact details with third parties for marketing. All payment transactions are encrypted and secure.'
        },
        'terms': {
            title: 'Terms of Service',
            content: 'By using our facilities, members agree to adhere to our code of conduct. This ensures a safe and respectful environment for everyone. Memberships are non-transferable. Cancellations must be requested 30 days in advance.'
        }
    };

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const res = await plansAPI.getPlans();
                setPlans(res.data);
            } catch (err) {
                console.error('Error fetching plans:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchPlans();
    }, []);

    const handlePlanClick = (plan) => {
        setSelectedPlan(plan);
        setShowModal(true);
    };

    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    if (loading) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
            <Loader2 className="animate-spin" size={48} color="var(--primary)" />
            <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>Loading experience...</p>
        </div>
    );

    return (
        <div style={{ fontFamily: '"Inter", sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', color: 'var(--text-main)' }}>
            {/* Header */}
            <header style={{
                position: 'fixed', top: 0, left: 0, right: 0,
                backgroundColor: 'var(--surface)',
                backdropFilter: 'blur(10px)', zIndex: 100,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 80px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                        borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                    }}>
                        <Award size={24} />
                    </div>
                    <span style={{ fontSize: '24px', fontWeight: '800', background: 'linear-gradient(to right, var(--text-main), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        SalonGym
                    </span>
                </div>

                <nav style={{ display: 'flex', gap: '24px' }}>
                    <a href="#home" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600' }}>Home</a>
                    <a href="#plans" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontWeight: '500' }}>Packages</a>
                    <a href="#coaches" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontWeight: '500' }}>Coaches</a>
                    <button
                        onClick={() => setShowAppointmentModal(true)}
                        style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer' }}
                    >
                        Book Appointment
                    </button>
                </nav>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button
                        onClick={toggleTheme}
                        style={{
                            padding: '8px',
                            background: 'var(--border)',
                            color: 'var(--text-main)',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                    >
                        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                    </button>
                    <button
                        onClick={() => setShowAppointmentModal(true)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '8px',
                            padding: '8px 16px', borderRadius: '8px',
                            background: 'var(--surface)', color: 'var(--primary)', border: '1px solid var(--primary)',
                            fontWeight: '600', cursor: 'pointer'
                        }}
                    >
                        <Calendar size={18} /> Book Visit
                    </button>
                    <button
                        onClick={() => navigate('/login')}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '8px',
                            padding: '8px 16px', borderRadius: '8px',
                            background: 'var(--text-main)', color: 'var(--surface)', border: 'none', cursor: 'pointer'
                        }}
                    >
                        <LogIn size={18} /> Admin Sign In
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <section id="home" style={{
                padding: '160px 80px 100px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center'
            }}>
                <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#dbeafe', color: 'var(--primary)', borderRadius: '100px', fontSize: '14px', fontWeight: '600', marginBottom: '24px' }}>
                        <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                        New: Personal Training + Spa Combo
                    </div>
                    <h1 style={{ fontSize: '64px', fontWeight: '900', lineHeight: '1.1', marginBottom: '24px', letterSpacing: '-0.02em' }}>
                        Elevate Your <br />
                        <span style={{ color: 'var(--primary)' }}>Mind & Body</span>
                    </h1>
                    <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '500px', lineHeight: '1.6' }}>
                        Experience the perfect fusion of high-intensity fitness and deep relaxation. World-class equipment, expert trainers, and luxury spa services.
                    </p>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <a href="#plans" style={{
                            padding: '16px 32px', background: 'var(--primary)', color: 'white', fontWeight: '700', borderRadius: '12px',
                            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 10px 20px -5px rgba(37, 99, 235, 0.3)'
                        }}>
                            Get Started Now <ArrowRight size={20} />
                        </a>
                        <button onClick={() => setShowAppointmentModal(true)} style={{
                            padding: '16px 32px', background: 'white', color: 'var(--text-main)', fontWeight: '700', borderRadius: '12px',
                            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--border)', cursor: 'pointer'
                        }}>
                            <Play size={20} fill="currentColor" /> Book Tour
                        </button>
                    </div>
                </div>
                <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                    <img
                        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200"
                        alt="Video Thumbnail"
                        style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                    />
                    <div style={{
                        position: 'absolute', inset: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'rgba(0,0,0,0.3)'
                    }}>
                        <div style={{
                            width: '80px', height: '80px', borderRadius: '50%',
                            background: 'var(--primary)', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', transform: 'scale(1)', transition: '0.3s'
                        }} className="play-button">
                            <Play size={32} fill="currentColor" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Video / About Section */}
            <section id="about" style={{ padding: '100px 80px', background: '#f8fafc' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
                    <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                        <img
                            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200"
                            alt="Video Thumbnail"
                            style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                        />
                        <div style={{
                            position: 'absolute', inset: 0,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: 'rgba(0,0,0,0.3)'
                        }}>
                            <div style={{
                                width: '80px', height: '80px', borderRadius: '50%',
                                background: 'var(--primary)', color: 'white',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', transform: 'scale(1)', transition: '0.3s'
                            }} className="play-button">
                                <Play size={32} fill="currentColor" />
                            </div>
                        </div>
                    </div>
                    <div>
                        <h2 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '24px' }}>Expert Advertising & <br />Shop Introduction</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '18px', marginBottom: '32px' }}>
                            Our SalonGym is a premier destination for those seeking a holistic approach to beauty and fitness.
                            Watch our commercial to explore the world-class machinery, experienced trainers, and premium salon treatments we offer.
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontWeight: '600' }}>
                                <CheckCircle color="#10b981" /> 50+ Modern Gym Equipment
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontWeight: '600' }}>
                                <CheckCircle color="#10b981" /> Certified Professional Trainers
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontWeight: '600' }}>
                                <CheckCircle color="#10b981" /> Luxury Spa & Hair Treatments
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Coaches Section */}
            <section id="coaches" style={{ padding: '100px 80px' }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '40px', fontWeight: '800' }}>Meet Our Professional Coaches</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Guidance from the best in the industry to help you reach your goals.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
                    {[
                        { name: 'Alex Rivera', role: 'Strength Coach', img: 'https://images.unsplash.com/photo-1567013127542-493a776f77cc?auto=format&fit=crop&w=400' },
                        { name: 'Sarah Jin', role: 'Yoga Specialist', img: 'https://images.unsplash.com/photo-1518611012118-2969c31484aa?auto=format&fit=crop&w=400' },
                        { name: 'Mike Thompson', role: 'Cardio Expert', img: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=400' },
                        { name: 'Elena Petrova', role: 'Nutritionist', img: 'https://images.unsplash.com/photo-1548690312-e3b507d17a47?auto=format&fit=crop&w=400' }
                    ].map((coach, i) => (
                        <div key={i} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                            <img src={coach.img} alt={coach.name} style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
                            <div style={{ padding: '20px', textAlign: 'center' }}>
                                <h4 style={{ fontWeight: '700', fontSize: '18px' }}>{coach.name}</h4>
                                <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{coach.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Plans Section */}
            <section id="plans" style={{ padding: '100px 80px', background: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)', color: 'white' }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '40px', fontWeight: '800' }}>Affordable Pricing Plans</h2>
                    <p style={{ opacity: 0.7, marginTop: '8px' }}>Choose the plan that fits your lifestyle and fitness goals.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', maxWidth: '1200px', margin: '0 auto' }}>
                    {plans.map((plan) => (
                        <div key={plan.id} className="card" style={{
                            background: '#1e293b', border: '1px solid #334155',
                            padding: '40px', display: 'flex', flexDirection: 'column'
                        }}>
                            <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '16px' }}>
                                {plan.duration} Plan
                            </div>
                            <h3 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '12px' }}>{plan.name}</h3>
                            <div style={{ fontSize: '48px', fontWeight: '900', marginBottom: '24px' }}>
                                ₹{plan.price}<span style={{ fontSize: '16px', fontWeight: '500', opacity: 0.7 }}>/period</span>
                            </div>
                            <p style={{ opacity: 0.8, marginBottom: '32px', flex: 1 }}>{plan.description}</p>
                            <button
                                onClick={() => handlePlanClick(plan)}
                                style={{
                                    width: '100%', padding: '16px', fontWeight: '700',
                                    background: 'var(--primary)', color: 'white',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                                }}
                            >
                                Select Plan <ArrowRight size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Sticky WhatsApp / Form Section */}
            <div style={{
                position: 'fixed', bottom: '30px', right: '30px',
                zIndex: 100, display: 'flex', flexDirection: 'column', gap: '16px'
            }}>
                <a
                    href="https://wa.me/911234567890"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                        width: '60px', height: '60px', borderRadius: '50%',
                        background: '#25d366', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 10px 25px rgba(37, 211, 102, 0.4)',
                        textDecoration: 'none'
                    }}
                >
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                        alt="WhatsApp"
                        style={{ width: '35px', height: '35px' }}
                    />
                </a>
            </div>

            {/* Footer */}
            <footer style={{ padding: '60px 80px', background: '#0f172a', borderTop: '1px solid #1e293b', color: 'white' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '40px' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                            <Award size={32} color="var(--primary)" />
                            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>SalonGym</h2>
                        </div>
                        <p style={{ opacity: 0.7, lineHeight: 1.8 }}>
                            The ultimate fitness and grooming destination. We believe in providing a premium environment for our members to flourish.
                        </p>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '24px' }}>Explore</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', opacity: 0.7 }}>
                            <span className="footer-link" onClick={() => setSelectedFooterItem(footerContent['about'])}>About Us</span>
                            <span className="footer-link" onClick={() => setSelectedFooterItem(footerContent['stories'])}>Success Stories</span>
                            <span className="footer-link" onClick={() => setSelectedFooterItem(footerContent['community'])}>Community</span>
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '24px' }}>Support</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', opacity: 0.7 }}>
                            <span className="footer-link" onClick={() => setSelectedFooterItem(footerContent['help'])}>Help Center</span>
                            <span className="footer-link" onClick={() => setSelectedFooterItem(footerContent['privacy'])}>Privacy Policy</span>
                            <span className="footer-link" onClick={() => setSelectedFooterItem(footerContent['terms'])}>Terms of Service</span>
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '24px' }}>Contact</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', opacity: 0.7 }}>
                            <span>info@salongym.com</span>
                            <span>+91 123 456 7890</span>
                            <span>Udaipur, Rajasthan</span>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Footer Content Modal */}
            {selectedFooterItem && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 200,
                    background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    animation: 'fadeIn 0.3s ease-out'
                }} onClick={() => setSelectedFooterItem(null)}>
                    <div style={{
                        background: 'white', width: '90%', maxWidth: '600px',
                        borderRadius: '24px', padding: '40px',
                        position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                        animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        maxHeight: '80vh', overflowY: 'auto', color: 'var(--text-main)'
                    }} onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setSelectedFooterItem(null)}
                            style={{
                                position: 'absolute', top: '24px', right: '24px',
                                background: '#f1f5f9', border: 'none', borderRadius: '50%',
                                width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', color: 'var(--text-muted)'
                            }}
                        >
                            <XCircle size={20} />
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                            <div style={{ padding: '10px', background: '#dbeafe', borderRadius: '12px', color: 'var(--primary)' }}>
                                <Award size={24} />
                            </div>
                            <h2 style={{ fontSize: '28px', fontWeight: '800' }}>{selectedFooterItem.title}</h2>
                        </div>

                        <div style={{ lineHeight: '1.8', color: 'var(--text-muted)', fontSize: '16px' }}>
                            {selectedFooterItem.content}
                        </div>

                        <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end' }}>
                            <button onClick={() => setSelectedFooterItem(null)} className="btn-primary">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideUp { from { opacity: 0; transform: translateY(40px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
                .footer-link { cursor: pointer; transition: 0.2s; position: relative; }
                .footer-link:hover { color: var(--primary); padding-left: 8px; }
                .footer-link::before { content: ''; position: absolute; left: 0; top: 50%; width: 4px; height: 4px; background: var(--primary); border-radius: 50%; opacity: 0; transform: translateY(-50%); transition: 0.2s; }
                .footer-link:hover::before { opacity: 1; left: -10px; }
            `}</style>

            {showModal && (
                <RegistrationModal
                    plan={selectedPlan}
                    onClose={() => setShowModal(false)}
                />
            )}

            {showAppointmentModal && (
                <AppointmentModal onClose={() => setShowAppointmentModal(false)} />
            )}
        </div>
    );
};

export default UserDashboard;
