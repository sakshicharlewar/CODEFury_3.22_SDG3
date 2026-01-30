import { useAuth } from '../context/AuthContext';

const TherapistDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Therapist Dashboard</h1>
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Welcome back, {user?.email}</h2>
        <p className="text-gray-600">Manage your patients and appointments.</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-indigo-50 p-4 rounded-lg">
                <h3 className="font-medium text-indigo-900">Active Patients</h3>
                <p className="text-indigo-700">12 Patients</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-medium text-yellow-900">Appointments</h3>
                <p className="text-yellow-700">3 Today</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-medium text-red-900">Alerts</h3>
                <p className="text-red-700">1 Patient needs attention</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TherapistDashboard;
