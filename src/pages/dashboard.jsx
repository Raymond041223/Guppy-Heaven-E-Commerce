function AdminDashboard() {
    return (
        <>
            <section>
                <div className="ml-70 container mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"> 
                    <div className="bg-white shadow-md rounded-lg p-6">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Total Sales
                        </h2>
                        <p className="text-gray-600 text-3xl">
                            $12,345
                        </p>
                    </div>
                    <div className="bg-white shadow-md rounded-lg p-6">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Total Orders
                        </h2>
                        <p className="text-gray-600 text-3xl">
                            567
                        </p>
                    </div> 

                    <div className="bg-white shadow-md rounded-lg p-6">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Total Customers
                        </h2>
                        <p className="text-gray-600 text-3xl">
                            123
                        </p>
                    </div>
                    <div className="bg-white shadow-md rounded-lg p-6">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Total Products
                        </h2>
                        <p className="text-gray-600 text-3xl">
                            45
                        </p>
                    </div>


                </div>
            </section>
        </>
    );
}

export default AdminDashboard;