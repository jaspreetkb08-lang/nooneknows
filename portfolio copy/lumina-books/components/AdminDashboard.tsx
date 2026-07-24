
import React, { useState, useEffect } from 'react';
const generateActivity = () => {
    const actions = ["shelved", "started reading", "finished", "reviewed", "downloaded"];
    const books = ["The Great Gatsby", "Fourth Wing", "It Ends With Us", "Dune", "1984", "Pride and Prejudice"];
    const users = ["Alice", "BookWorm99", "ReaderOne", "John Doe", "Sarah J.", "Mike", "LuminaFan"];
    
    const user = users[Math.floor(Math.random() * users.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const book = books[Math.floor(Math.random() * books.length)];
    
    return {
        id: Math.random().toString(36).substr(2, 9),
        user,
        action,
        book,
        time: "Just now"
    };
};

interface UserData {
    id: string;
    email: string;
    role: string;
    lastLogin?: any;
    joinedAt?: any;
}

const AdminDashboard: React.FC = () => {
    const [realUsers, setRealUsers] = useState<UserData[]>([]);
    const [activeUsers, setActiveUsers] = useState(124);
    const [activities, setActivities] = useState<any[]>([
        { id: '1', user: 'Sarah J.', action: 'reviewed', book: 'The Silent Patient', time: '2 mins ago' },
        { id: '2', user: 'Mike', action: 'shelved', book: 'Project Hail Mary', time: '5 mins ago' },
        { id: '3', user: 'ReaderOne', action: 'finished', book: 'Verity', time: '12 mins ago' },
    ]);
    const [loadingUsers, setLoadingUsers] = useState(true);

    // Fetch real users (Mocked since Firebase is removed)
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                // Mock delay
                await new Promise(resolve => setTimeout(resolve, 600));
                
                const mockUsersList: UserData[] = [
                    { id: "mock-user-1", email: "reader1@example.com", role: "reader", lastLogin: new Date(Date.now() - 3600000) },
                    { id: "mock-user-2", email: "bookworm99@example.com", role: "reader", lastLogin: new Date(Date.now() - 86400000) },
                    { id: "mock-user-3", email: "sarah.j@library.com", role: "reader", lastLogin: new Date() },
                    { id: "mock-user-4", email: "admin@lumina.com", role: "admin", lastLogin: new Date(Date.now() - 500000) },
                ];
                
                setRealUsers(mockUsersList);
            } catch (error) {
                console.error("Error fetching users:", error);
            } finally {
                setLoadingUsers(false);
            }
        };

        fetchUsers();
    }, []);

    // Simulate live updates for activity feed
    useEffect(() => {
        const interval = setInterval(() => {
            // Randomly fluctuate active users
            setActiveUsers(prev => prev + Math.floor(Math.random() * 5) - 2);
            
            // Randomly add activity
            if (Math.random() > 0.6) {
                const newActivity = generateActivity();
                setActivities(prev => [newActivity, ...prev].slice(0, 8)); // Keep last 8
            }
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const formatDate = (timestamp: any) => {
        if (!timestamp) return 'N/A';
        // Handle Firestore Timestamp or Date object
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="animate-fade-in space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stat Card 1 */}
                <div className="bg-stone-900 border border-stone-800 p-6 rounded-sm shadow-lg relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                         <svg className="w-16 h-16 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                    </div>
                    <h3 className="text-stone-500 font-serif font-bold uppercase tracking-widest text-xs mb-2">Live Readers</h3>
                    <div className="text-4xl font-serif text-stone-100 flex items-baseline gap-2">
                        {activeUsers}
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                    </div>
                    <p className="text-stone-600 text-sm mt-2">Currently logged in</p>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-stone-900 border border-stone-800 p-6 rounded-sm shadow-lg">
                    <h3 className="text-stone-500 font-serif font-bold uppercase tracking-widest text-xs mb-2">Total Community</h3>
                    <div className="text-4xl font-serif text-stone-100">{realUsers.length > 0 ? realUsers.length : '8,492'}</div>
                    <p className="text-stone-600 text-sm mt-2">Registered accounts</p>
                </div>

                {/* Stat Card 3 */}
                <div className="bg-stone-900 border border-stone-800 p-6 rounded-sm shadow-lg">
                    <h3 className="text-stone-500 font-serif font-bold uppercase tracking-widest text-xs mb-2">Books Shelved</h3>
                    <div className="text-4xl font-serif text-stone-100">42.1k</div>
                    <p className="text-stone-600 text-sm mt-2">Across all genres</p>
                </div>
            </div>

            {/* REAL USER LIST */}
            <div className="bg-stone-900 border border-stone-800 rounded-sm shadow-lg overflow-hidden flex flex-col">
                <div className="p-6 border-b border-stone-800 bg-stone-950/50 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-serif font-bold text-stone-200">Registered Users Registry</h3>
                        <p className="text-stone-500 text-sm italic">IRL User Data from Firestore</p>
                    </div>
                    <span className="text-xs text-stone-600 uppercase tracking-widest border border-stone-800 px-2 py-1 rounded-sm">
                        Total: {realUsers.length}
                    </span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-stone-800 text-xs text-stone-500 uppercase tracking-widest bg-stone-950/30">
                                <th className="p-4 font-bold">Email</th>
                                <th className="p-4 font-bold">User ID</th>
                                <th className="p-4 font-bold">Role</th>
                                <th className="p-4 font-bold">Last Login</th>
                            </tr>
                        </thead>
                        <tbody className="text-stone-300 font-serif text-sm">
                            {loadingUsers ? (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-stone-500 italic">Fetching records from the archives...</td>
                                </tr>
                            ) : realUsers.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-stone-500 italic">No registered users found in database yet.</td>
                                </tr>
                            ) : (
                                realUsers.map((user) => (
                                    <tr key={user.id} className="border-b border-stone-800/50 hover:bg-stone-800/50 transition-colors">
                                        <td className="p-4 text-stone-200 font-bold">{user.email}</td>
                                        <td className="p-4 text-stone-500 font-mono text-xs">{user.id}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-sm text-[0.65rem] font-sans font-bold uppercase tracking-wider border
                                                ${user.role === 'admin' 
                                                    ? 'bg-red-900/20 text-red-500 border-red-900/50' 
                                                    : 'bg-amber-900/20 text-amber-500 border-amber-900/50'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="p-4 text-stone-400">{formatDate(user.lastLogin)}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 h-[500px]">
                {/* Activity Feed */}
                <div className="flex-1 bg-stone-900 border border-stone-800 rounded-sm shadow-lg overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-stone-800 bg-stone-950/50">
                        <h3 className="text-xl font-serif font-bold text-stone-200">Live Activity Feed</h3>
                        <p className="text-stone-500 text-sm italic">Real-time actions from the community (Simulated)</p>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-0">
                        {activities.map((activity, idx) => (
                            <div key={activity.id} className="p-4 border-b border-stone-800/50 hover:bg-stone-800/50 transition-colors flex items-center gap-4 animate-fade-in">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold font-serif
                                    ${idx % 2 === 0 ? 'bg-amber-900/20 text-amber-600' : 'bg-stone-800 text-stone-400'}
                                `}>
                                    {activity.user.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <p className="text-stone-300 text-sm">
                                        <span className="font-bold text-stone-200">{activity.user}</span>
                                        <span className="text-stone-500"> {activity.action} </span>
                                        <span className="font-serif italic text-amber-600">{activity.book}</span>
                                    </p>
                                    <p className="text-xs text-stone-600 mt-1">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Popularity Chart (Mock Visual) */}
                <div className="lg:w-1/3 bg-stone-900 border border-stone-800 rounded-sm shadow-lg p-6 flex flex-col">
                    <h3 className="text-xl font-serif font-bold text-stone-200 mb-6">Trending Genres</h3>
                    <div className="flex-1 flex flex-col justify-center space-y-6">
                        {[
                            { label: "Dark Academia", val: "92%", color: "bg-amber-600" },
                            { label: "Romantasy", val: "85%", color: "bg-amber-700" },
                            { label: "Psych Thriller", val: "64%", color: "bg-stone-600" },
                            { label: "Sci-Fi", val: "45%", color: "bg-stone-700" },
                            { label: "Historical", val: "30%", color: "bg-stone-800" }
                        ].map(stat => (
                            <div key={stat.label} className="space-y-2">
                                <div className="flex justify-between text-sm font-bold text-stone-400 uppercase tracking-wider">
                                    <span>{stat.label}</span>
                                    <span>{stat.val}</span>
                                </div>
                                <div className="h-2 w-full bg-stone-950 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full ${stat.color} transition-all duration-1000`} style={{ width: stat.val }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
