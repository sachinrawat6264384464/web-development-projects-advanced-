import { useEffect, useState } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Clock } from 'lucide-react';

const Activities = () => {
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const res = await api.get('activities/');
                setActivities(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchActivities();
    }, []);

    return (
        <Layout>
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Clock className="text-blue-600" /> Activity Log
            </h2>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider">
                        <tr>
                            <th className="p-6 font-medium">Type</th>
                            <th className="p-6 font-medium">Description</th>
                            <th className="p-6 font-medium">Time</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {activities.map((activity) => (
                            <tr key={activity.id} className="hover:bg-slate-50 transition-colors">
                                <td className="p-6">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${activity.action_type === 'SALE' ? 'bg-green-100 text-green-700' :
                                            activity.action_type === 'STOCK_IN' ? 'bg-blue-100 text-blue-700' :
                                                'bg-slate-100 text-slate-700'
                                        }`}>
                                        {activity.action_type}
                                    </span>
                                </td>
                                <td className="p-6 text-slate-700 font-medium">
                                    {activity.description}
                                </td>
                                <td className="p-6 text-slate-500 text-sm">
                                    {new Date(activity.timestamp).toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
};

export default Activities;
