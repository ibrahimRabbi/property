'use client'; 
import React from 'react';
import { Bell } from 'lucide-react';
import { useGetAllNotificationQuery } from '@/redux/baseApi';

export default function NotificationList() {
  const notifications = [
    { message: "New agent just registered", time: "Fri 12:30pm" },
    { message: "New agent just registered", time: "Fri 12:30pm" },
    { message: "New agent just registered", time: "Fri 12:30pm" },
    { message: "New agent just registered", time: "Fri 12:30pm" }
  ];

  const {data, error, isLoading} = useGetAllNotificationQuery({});
console.log(data?.data)
  return (
    <div className="bg-white p-6 max-w-md">
      <div className="space-y-4">
        {notifications.map((notification, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="mt-1">
              <Bell className="w-5 h-5 text-gray-700" />
            </div>
            <div>
              <p className="text-gray-900 text-sm font-medium">
                {notification.message}
              </p>
              <p className="text-gray-500 text-xs mt-0.5">
                {notification.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}