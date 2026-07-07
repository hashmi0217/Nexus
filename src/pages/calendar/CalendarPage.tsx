import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Video, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

interface Meeting {
  id: number;
  title: string;
  time: string;
  date: string;
  type: string;
  attendee: string;
}

export const CalendarPage: React.FC = () => {
  const [meetings, setMeetings] = useState<Meeting[]>([
    { id: 1, title: 'Seed Round Discussion', time: '11:00 AM - 11:45 AM', date: '2026-07-05', type: 'Zoom Call', attendee: 'Michael Rodriguez (Investor)' },
    { id: 2, title: 'Product Demo & Architecture Review', time: '03:00 PM - 04:00 PM', date: '2026-07-08', type: 'Google Meet', attendee: 'Sarah Jenkins (TechWave AI)' }
  ]);

  return (
    <div className="space-y-6 p-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Schedules & Meetings</h1>
          <p className="text-gray-600">Manage your virtual pitches and follow-ups</p>
        </div>
        <Button leftIcon={<Plus size={18} />}>Schedule Meeting</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Simple Interactive Calendar Widget */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">July 2026</h2>
              <div className="flex space-x-2">
                <button className="p-1.5 border rounded-md hover:bg-gray-50"><ChevronLeft size={16} /></button>
                <button className="p-1.5 border rounded-md hover:bg-gray-50"><ChevronRight size={16} /></button>
              </div>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-gray-500 uppercase mb-2">
                <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
              </div>
              <div className="grid grid-cols-7 gap-2 h-64">
                {Array.from({ length: 31 }).map((_, i) => {
                  const day = i + 1;
                  const hasMeeting = day === 5 || day === 8;
                  return (
                    <div 
                      key={day} 
                      className={`p-2 border rounded-md flex flex-col justify-between items-center cursor-pointer transition-all ${
                        hasMeeting ? 'border-primary-500 bg-primary-50 font-bold text-primary-700' : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <span>{day}</span>
                      {hasMeeting && <span className="w-1.5 h-1.5 bg-primary-600 rounded-full"></span>}
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Meeting Details Sidebar */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 px-1">Upcoming Appointments</h2>
          {meetings.map(meeting => (
            <Card key={meeting.id} className="border-l-4 border-l-primary-500">
              <CardBody className="space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-medium text-gray-900 text-sm">{meeting.title}</h3>
                  <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600 font-mono">{meeting.date}</span>
                </div>
                <p className="text-xs text-gray-500 font-medium">With: {meeting.attendee}</p>
                <div className="flex items-center space-x-4 text-xs text-gray-600 pt-1 border-t border-gray-100">
                  <div className="flex items-center"><Clock size={14} className="mr-1 text-gray-400" /> {meeting.time}</div>
                  <div className="flex items-center text-primary-600 font-medium"><Video size={14} className="mr-1" /> {meeting.type}</div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};