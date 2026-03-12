function DashboardSidebar() {
    return (
        <>
        <aside>
                <div className="bg-white shadow-md rounded-lg p-6 w-64 h-screen  flex py-2">
                    <ul>
                        <li>
                            <a href="/admin/dashboard" className="text-gray-600 hover:text-blue-600 transition">
                                Dashboard
                            </a>
                        </li>
                        <li>
                            <a href="/admin/dashboard" className="text-gray-600 hover:text-blue-600 transition">
                                Customer CheckOut
                            </a>
                        </li>
                        <li>
                            <a href="/admin/dashboard" className="text-gray-600 hover:text-blue-600 transition">
                                Messages
                            </a>
                        </li>
                        <li>
                            <a href="/admin/dashboard" className="text-gray-600 hover:text-blue-600 transition">
                                Settings
                            </a>
                        </li>
                    </ul>
            </div>
        </aside>
        </>


    );
}

export default DashboardSidebar;