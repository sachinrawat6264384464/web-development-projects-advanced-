import React, { useState, useEffect } from 'react';
import api from '../api';
import { Building, Lock, Globe, Mail, Phone, MapPin } from 'lucide-react';

const Settings = () => {
    const [companyInfo, setCompanyInfo] = useState({
        name: '', address: '', contact: '', email: '', website: ''
    });
    const [passwordData, setPasswordData] = useState({
        old_password: '', new_password: '', confirm_password: ''
    });
    const [message, setMessage] = useState({ text: '', type: '' });

    useEffect(() => {
        fetchCompanyInfo();
    }, []);

    const fetchCompanyInfo = async () => {
        try {
            const res = await api.get('company-info/');
            if (res.data.name) setCompanyInfo(res.data);
        } catch (err) { console.error(err); }
    };

    const handleInfoSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('company-info/', companyInfo);
            setMessage({ text: 'Company info updated!', type: 'success' });
        } catch (err) { setMessage({ text: 'Update failed', type: 'error' }); }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        if (passwordData.new_password !== passwordData.confirm_password) {
            setMessage({ text: 'Passwords do not match', type: 'error' });
            return;
        }
        try {
            await api.post('change-password/', passwordData);
            setMessage({ text: 'Password changed successfully!', type: 'success' });
            setPasswordData({ old_password: '', new_password: '', confirm_password: '' });
        } catch (err) { setMessage({ text: err.response?.data?.error || 'Failed to change password', type: 'error' }); }
    };

    return (
        <div style={{ marginLeft: '300px', padding: '20px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '30px' }}>Settings</h2>

            {message.text && (
                <div style={{
                    padding: '12px 20px',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    background: message.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)',
                    color: message.type === 'success' ? 'var(--success)' : 'var(--accent)',
                    border: `1px solid ${message.type === 'success' ? 'var(--success)' : 'var(--accent)'}`
                }}>
                    {message.text}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                {/* Company Info */}
                <div className="glass" style={{ padding: '30px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                        <Building color="var(--primary)" />
                        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Company Information</h3>
                    </div>
                    <form onSubmit={handleInfoSubmit}>
                        <div style={{ marginBottom: '15px' }}>
                            <label>Company Name</label>
                            <input type="text" className="input-field" value={companyInfo.name} onChange={e => setCompanyInfo({ ...companyInfo, name: e.target.value })} required />
                        </div>
                        <div style={{ marginBottom: '15px' }}>
                            <label>Address</label>
                            <textarea className="input-field" rows="2" value={companyInfo.address} onChange={e => setCompanyInfo({ ...companyInfo, address: e.target.value })} required></textarea>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                            <div>
                                <label>Contact</label>
                                <input type="text" className="input-field" value={companyInfo.contact} onChange={e => setCompanyInfo({ ...companyInfo, contact: e.target.value })} required />
                            </div>
                            <div>
                                <label>Email</label>
                                <input type="email" className="input-field" value={companyInfo.email} onChange={e => setCompanyInfo({ ...companyInfo, email: e.target.value })} required />
                            </div>
                        </div>
                        <div style={{ marginBottom: '25px' }}>
                            <label>Website</label>
                            <input type="url" className="input-field" value={companyInfo.website} onChange={e => setCompanyInfo({ ...companyInfo, website: e.target.value })} />
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Update Information</button>
                    </form>
                </div>

                {/* Change Password */}
                <div className="glass" style={{ padding: '30px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                        <Lock color="var(--accent)" />
                        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Security</h3>
                    </div>
                    <form onSubmit={handlePasswordSubmit}>
                        <div style={{ marginBottom: '15px' }}>
                            <label>Old Password</label>
                            <input type="password" className="input-field" value={passwordData.old_password} onChange={e => setPasswordData({ ...passwordData, old_password: e.target.value })} required />
                        </div>
                        <div style={{ marginBottom: '15px' }}>
                            <label>New Password</label>
                            <input type="password" className="input-field" value={passwordData.new_password} onChange={e => setPasswordData({ ...passwordData, new_password: e.target.value })} required />
                        </div>
                        <div style={{ marginBottom: '25px' }}>
                            <label>Confirm New Password</label>
                            <input type="password" className="input-field" value={passwordData.confirm_password} onChange={e => setPasswordData({ ...passwordData, confirm_password: e.target.value })} required />
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%', background: 'linear-gradient(135deg, var(--accent), #e11d48)' }}>Change Password</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Settings;
