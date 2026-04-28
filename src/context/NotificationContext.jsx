import { createContext, useContext, useState } from "react";

const NotificationContext = createContext(null);

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: "success", title: "Campaign Sent", message: "Summer Promo SMS campaign delivered to 12,450 contacts.", time: "2 min ago", read: false },
    { id: 2, type: "warning", title: "Low Balance", message: "Your credit balance is below GHS 50. Top up to continue sending.", time: "15 min ago", read: false },
    { id: 3, type: "error", title: "Delivery Failed", message: "47 messages failed in 'Newsletter June' campaign.", time: "1 hr ago", read: false },
    { id: 4, type: "info", title: "New Contact Import", message: "1,200 contacts imported successfully from CSV.", time: "3 hr ago", read: true },
    { id: 5, type: "success", title: "WhatsApp Campaign", message: "Promotional WhatsApp campaign reached 98.2% delivery.", time: "5 hr ago", read: true },
  ]);

  const markAllRead = () => setNotifications(n => n.map(x => ({ ...x, read: true })));
  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = (notif) => {
    setNotifications(prev => [{ ...notif, id: Date.now(), read: false }, ...prev]);
  };

  return (
    <NotificationContext.Provider value={{ notifications, markAllRead, unreadCount, addNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};
