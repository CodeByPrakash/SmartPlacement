'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface Notification {
    id: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'alert';
    read: boolean;
    date: Date;
}

interface NotificationContextProps {
    notifications: Notification[];
    unreadCount: number;
    addNotification: (msg: string, type?: 'info' | 'success' | 'warning' | 'alert') => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextProps>({
    notifications: [],
    unreadCount: 0,
    addNotification: () => { },
    markAsRead: () => { },
    markAllAsRead: () => { },
    clearAll: () => { }
});

export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
    const { user } = useAuth();
    const [notifications, setNotifications] = useState<Notification[]>([]);

    // When user logs in, seed some initial notifications based on their profile
    useEffect(() => {
        if (user) {
            setNotifications([
                {
                    id: '1',
                    message: `Welcome to SmartPlacement, ${user.name}! Please ensure your profile is up to date.`,
                    type: 'info',
                    read: false,
                    date: new Date()
                },
                {
                    id: '2',
                    message: `Your personalized ${user.targetField || 'General'} Learning Roadmap is ready to be generated.`,
                    type: 'success',
                    read: false,
                    date: new Date()
                }
            ]);
        } else {
            setNotifications([]);
        }
    }, [user]);

    const addNotification = (msg: string, type: 'info' | 'success' | 'warning' | 'alert' = 'info') => {
        const newNotif: Notification = {
            id: Math.random().toString(36).substr(2, 9),
            message: msg,
            type,
            read: false,
            date: new Date()
        };
        setNotifications(prev => [newNotif, ...prev]);
    };

    const markAsRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAsRead, markAllAsRead, clearAll }}>
            {children}
        </NotificationContext.Provider>
    );
};

export const useNotifications = () => useContext(NotificationContext);
