import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    const handleLogout = () => {
        localStorage.removeItem('isAuth');
        window.location.href = '/login';
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar />
            <div className="ml-64">
                <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
                    <h2 className="text-xl font-semibold text-gray-800">Admin Panel</h2>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    >
                        Logout
                    </button>
                </header>
                <main className="p-8">
                    {children || <div className="text-gray-500">Page Content</div>}
                </main>
            </div>
        </div>
    );
};

export default Layout;
