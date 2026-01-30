import { useAuth } from '../context/AuthContext';

const PatientDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Patient Dashboard</h1>
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Welcome back, {user?.email}</h2>
        <p className="text-gray-600">Your rehabilitation journey continues here.</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-medium text-blue-900">Next Session</h3>
                <p className="text-blue-700">Today, 2:00 PM</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-medium text-green-900">Progress</h3>
                <p className="text-green-700">85% Completion</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-medium text-purple-900">Messages</h3>
                <p className="text-purple-700">2 New Messages</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
