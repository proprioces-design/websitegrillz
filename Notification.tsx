import React, { useState, useEffect } from 'react';
import { NotificationMessage } from '../types';
import { Icon } from './Icons';

interface NotificationProps {
    notification: NotificationMessage | null;
    onClear: () => void;
}

export const Notification: React.FC<NotificationProps> = ({ notification, onClear }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (notification) {
            setIsVisible(true);
            const timer = setTimeout(() => {
                setIsVisible(false);
                // Allow time for fade-out animation before clearing
                setTimeout(onClear, 500);
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [notification, onClear]);

    if (!notification) return null;
    
    const iconName = {
        success: 'check-circle',
        error: 'times-circle',
        info: 'info-circle'
    }[notification.type];

    return (
        <div className={`notification ${notification.type} ${isVisible ? 'show' : ''}`}>
            <Icon name={iconName} className="icon" />
            <span>{notification.message}</span>
            <div className="notification-progress"></div>
        </div>
    );
};
