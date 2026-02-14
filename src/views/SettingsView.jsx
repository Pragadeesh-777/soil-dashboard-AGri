import React, { useState } from 'react';
import { Bell, Shield, Save, Smartphone, Wifi } from 'lucide-react';

export default function SettingsView() {
    const [toggles, setToggles] = useState({
        autoIrrigation: true,
        notifications: true,
        dataSaver: false,
        remoteAccess: true
    });

    const handleToggle = (key) => {
        setToggles(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="glass-panel p-8 rounded-2xl border border-white/5">
                <h3 className="font-orbitron text-xl text-white mb-6">System Preferences</h3>

                <div className="space-y-6">
                    {/* Setting Item */}
                    <div className="flex items-center justify-between pb-6 border-b border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-neon-blue/10 rounded-lg text-neon-blue">
                                <Wifi className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-white font-medium">Auto-Irrigation Logic</div>
                                <div className="text-xs text-gray-500">Allow AI to control zone valves based on sensors</div>
                            </div>
                        </div>
                        <button
                            onClick={() => handleToggle('autoIrrigation')}
                            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${toggles.autoIrrigation ? 'bg-neon-green' : 'bg-gray-700'}`}
                        >
                            <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${toggles.autoIrrigation ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                    </div>

                    <div className="flex items-center justify-between pb-6 border-b border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-neon-purple/10 rounded-lg text-neon-purple">
                                <Bell className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-white font-medium">Critical Alerts</div>
                                <div className="text-xs text-gray-500">Push notifications for moisture drops &lt; 30%</div>
                            </div>
                        </div>
                        <button
                            onClick={() => handleToggle('notifications')}
                            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${toggles.notifications ? 'bg-neon-green' : 'bg-gray-700'}`}
                        >
                            <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${toggles.notifications ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                    </div>

                    <div className="flex items-center justify-between pb-6 border-b border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-neon-orange/10 rounded-lg text-neon-orange">
                                <Shield className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-white font-medium">Secure Remote Access</div>
                                <div className="text-xs text-gray-500">Enable control from mobile devices</div>
                            </div>
                        </div>
                        <button
                            onClick={() => handleToggle('remoteAccess')}
                            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${toggles.remoteAccess ? 'bg-neon-green' : 'bg-gray-700'}`}
                        >
                            <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${toggles.remoteAccess ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                    </div>
                </div>

                <div className="mt-8 pt-4 flex justify-end gap-3">
                    <button className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white transition-colors">Reset Defaults</button>
                    <button className="px-6 py-2 rounded-lg bg-neon-green text-black font-bold text-sm hover:bg-green-400 transition-colors shadow-[0_0_15px_rgba(57,255,20,0.3)]">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
