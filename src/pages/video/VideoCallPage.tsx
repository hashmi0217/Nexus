import React, { useState } from 'react';
import { Video, VideoOff, Mic, MicOff, PhoneOff, Monitor, Play, Users, MessageSquare } from 'lucide-react';
import { Card, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const VideoCallPage: React.FC = () => {
  const [isInCall, setIsInCall] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);

  return (
    <div className="space-y-6 p-2 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Virtual Pitch Room</h1>
        <p className="text-gray-600">Secure WebRTC frontend interface for entrepreneur-investor live presentations</p>
      </div>

      {!isInCall ? (
        /* Pre-Call Setup Lobby */
        <Card className="max-w-xl mx-auto border border-gray-200 shadow-md">
          <CardBody className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto text-primary-600">
              <Video size={40} />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-gray-900">Ready to join the session?</h2>
              <p className="text-sm text-gray-500">Test your media stream node hardware feeds configuration before entering the active secure pipeline room.</p>
            </div>

            {/* Mock Local Hardware Stream Check Frame */}
            <div className="relative bg-gray-900 aspect-video rounded-xl overflow-hidden flex items-center justify-center border border-gray-800">
              {isVideoOn ? (
                <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-t from-black/50 via-transparent to-transparent">
                  <div className="self-end bg-black/40 text-[11px] text-white px-2 py-0.5 rounded font-mono">Camera Active</div>
                  <div className="flex items-center gap-2 text-white text-xs font-medium">
                    <div className="w-2 h-2 bg-success-500 rounded-full animate-ping" />
                    <span>Nizam Uddin Hashmi (You)</span>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500 space-y-1">
                  <VideoOff size={32} className="mx-auto text-gray-600" />
                  <p className="text-xs">Your video camera feed is muted</p>
                </div>
              )}
            </div>

            {/* Media Controller Toggles */}
            <div className="flex justify-center gap-3">
              <button 
                onClick={() => setIsAudioOn(!isAudioOn)} 
                className={`p-3 border rounded-full transition-colors ${isAudioOn ? 'bg-white hover:bg-gray-50 border-gray-300 text-gray-700' : 'bg-error-50 border-error-200 text-error-600'}`}
              >
                {isAudioOn ? <Mic size={20} /> : <MicOff size={20} />}
              </button>
              <button 
                onClick={() => setIsVideoOn(!isVideoOn)} 
                className={`p-3 border rounded-full transition-colors ${isVideoOn ? 'bg-white hover:bg-gray-50 border-gray-300 text-gray-700' : 'bg-error-50 border-error-200 text-error-600'}`}
              >
                {isVideoOn ? <Video size={20} /> : <VideoOff size={20} />}
              </button>
            </div>

            <Button 
              fullWidth 
              size="lg" 
              leftIcon={<Play size={18} />} 
              onClick={() => setIsInCall(true)}
            >
              Start Strategic Pitch Presentation
            </Button>
          </CardBody>
        </Card>
      ) : (
        /* Active Conference Call Board Interface Frame */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-180px)]">
          {/* Main Meeting Matrix Stream Area */}
          <div className="lg:col-span-3 flex flex-col bg-gray-900 rounded-xl overflow-hidden relative border border-gray-800 shadow-inner">
            
            {/* View Feeds Matrix */}
            <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              {/* Box 1: Remote Attendee (Investor Node) */}
              <div className="bg-gray-800 aspect-video rounded-lg overflow-hidden relative border border-gray-700 flex items-center justify-center group shadow-md">
                <img 
                  src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg" 
                  alt="Michael Rodriguez" 
                  className="w-full h-full object-cover opacity-80" 
                />
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-xs font-medium text-white px-3 py-1 rounded-md flex items-center gap-2">
                  <Mic size={12} className="text-primary-400" />
                  <span>Michael Rodriguez (Lead Investor Node)</span>
                </div>
              </div>

              {/* Box 2: Local User Feed */}
              <div className="bg-gray-800 aspect-video rounded-lg overflow-hidden relative border border-gray-700 flex items-center justify-center group shadow-md">
                {isVideoOn ? (
                  <div className="w-full h-full bg-gradient-to-br from-primary-900/40 to-gray-800 flex items-center justify-center">
                    <Video size={40} className="text-primary-400/40 animate-pulse" />
                  </div>
                ) : (
                  <VideoOff size={32} className="text-gray-600" />
                )}
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-xs font-medium text-white px-3 py-1 rounded-md flex items-center gap-2">
                  {isAudioOn ? <Mic size={12} className="text-success-400" /> : <MicOff size={12} className="text-error-400" />}
                  <span>Nizam Uddin Hashmi (You)</span>
                </div>
              </div>
            </div>

            {/* Bottom Stream Floating Action Control Pipeline */}
            <div className="bg-gray-950/90 border-t border-gray-800 p-4 flex justify-between items-center px-8">
              <div className="text-xs text-gray-400 font-mono hidden md:block">00:04:12 | Encryption Active</div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsAudioOn(!isAudioOn)} 
                  className={`p-3 rounded-xl transition-all ${isAudioOn ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-error-600 hover:bg-error-700 text-white'}`}
                >
                  {isAudioOn ? <Mic size={18} /> : <MicOff size={18} />}
                </button>
                <button 
                  onClick={() => setIsVideoOn(!isVideoOn)} 
                  className={`p-3 rounded-xl transition-all ${isVideoOn ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-error-600 hover:bg-error-700 text-white'}`}
                >
                  {isVideoOn ? <Video size={18} /> : <VideoOff size={18} />}
                </button>
                <button 
                  onClick={() => setIsScreenSharing(!isScreenSharing)} 
                  className={`p-3 rounded-xl transition-all ${isScreenSharing ? 'bg-primary-600 hover:bg-primary-700 text-white' : 'bg-gray-800 hover:bg-gray-700 text-gray-300'}`}
                >
                  <Monitor size={18} />
                </button>
                <button 
                  onClick={() => { setIsInCall(false); setIsScreenSharing(false); }} 
                  className="p-3 bg-error-600 hover:bg-error-700 text-white rounded-xl transition-all font-semibold flex items-center gap-1 px-4 text-xs uppercase"
                >
                  <PhoneOff size={16} /> Disconnect
                </button>
              </div>

              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 text-xs font-mono font-bold hidden md:flex">HD</div>
            </div>
          </div>

          {/* Right Panel: Call Logs & Room Info */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col shadow-sm">
            <div className="p-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2"><Users size={16} className="text-primary-600" /> Room Attendees</h3>
            </div>
            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
              <div className="flex items-center justify-between text-xs p-2 bg-gray-50 rounded border">
                <span className="font-medium text-gray-800">Michael Rodriguez</span>
                <span className="text-[10px] bg-primary-100 text-primary-700 px-1.5 rounded font-mono">Host</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 bg-gray-50 rounded border">
                <span className="font-medium text-gray-800">Nizam Uddin Hashmi</span>
                <span className="text-[10px] bg-success-100 text-success-700 px-1.5 rounded font-mono">Presenter</span>
              </div>
            </div>
            <div className="p-3 border-t bg-gray-50 text-center text-[11px] text-gray-500 font-medium">
              WebRTC Channel Room #NEX-702
            </div>
          </div>
        </div>
      )}
    </div>
  );
};