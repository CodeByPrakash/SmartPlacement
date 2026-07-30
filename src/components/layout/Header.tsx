'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationContext';
import { useTheme } from '@/context/ThemeContext';
import './Header.css';

interface HeaderProps {
    title: string;
    userName?: string;
}

export default function Header({ title, userName = 'User' }: HeaderProps) {
    const { user } = useAuth();
    const { notifications, unreadCount, markAsRead, markAllAsRead, clearAll } = useNotifications();
    const { theme, toggleTheme } = useTheme();

    const displayUser = user?.name || userName;

    const [showNotifications, setShowNotifications] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="dashboard-header glass-panel">
            <div className="header-title">
                <h1>{title}</h1>
            </div>
            <div className="header-actions">
                <button
                    className="btn-text"
                    onClick={toggleTheme}
                    title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                    style={{ fontSize: '1.25rem', background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.25rem 0.5rem' }}
                >
                    {theme === 'light' ? '🌙' : '☀️'}
                </button>

                <div className="notification-wrapper" ref={dropdownRef}>
                    <button
                        className="notification-btn"
                        aria-label="Notifications"
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <span className="icon">🔔</span>
                        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
                    </button>

                    {showNotifications && (
                        <div className="notification-dropdown glass-panel">
                            <div className="dropdown-header">
                                <h3>Notifications</h3>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button onClick={markAllAsRead} className="btn-text">Mark all read</button>
                                    <button onClick={clearAll} className="btn-text" style={{ color: 'var(--danger)' }}>Clear</button>
                                </div>
                            </div>
                            <div className="dropdown-body">
                                {notifications.length === 0 ? (
                                    <div className="empty-state">No new notifications</div>
                                ) : (
                                    notifications.map(note => (
                                        <div
                                            key={note.id}
                                            className={`notification-item ${note.read ? 'read' : 'unread'} ${note.type}`}
                                            onClick={() => markAsRead(note.id)}
                                        >
                                            <div className="notification-dot"></div>
                                            <div className="notification-content">
                                                <p>{note.message}</p>
                                                <span className="time">{new Date(note.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="user-profile">
                    <div className="avatar">
                        {displayUser.charAt(0).toUpperCase()}
                    </div>
                    <span className="user-name" style={{ display: 'flex', flexDirection: 'column' }}>
                        <span>{displayUser}</span>
                        {user?.branch && <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user.branch}</span>}
                    </span>
                </div>
            </div>
        </header>
    );
}
