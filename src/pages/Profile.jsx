import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Profile = () => {
  const { user } = useContext(AppContext);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Account Settings</h1>
          <p className="text-gray-500 mt-1">Manage your profile information and view your order history.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-24"></div>
              <div className="px-6 pb-6">
                <div className="relative -mt-12 mb-4">
                  <div className="w-24 h-24 bg-white rounded-2xl shadow-md p-1">
                    <div className="w-full h-full bg-blue-50 rounded-xl flex items-center justify-center text-3xl font-bold text-blue-600 border border-blue-100">
                      {user.username?.charAt(0).toUpperCase()}
                    </div>
                  </div>
                </div>
                
                <h2 className="text-xl font-bold text-gray-900">{user.username}</h2>
                <p className="text-gray-500 text-sm mb-4">{user.email}</p>
                
                <div className="space-y-4 pt-4 border-t border-gray-50">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Phone</span>
                    <p className="text-sm text-gray-700 font-medium">{user.phone || "Not linked"}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Bio</span>
                    <p className="text-sm text-gray-600 italic">"{user.bio || "No bio added yet..."}"</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Default Address</span>
                    <p className="text-sm text-gray-700 leading-relaxed">{user.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Order History</h3>
                <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2.5 py-1 rounded-full">
                  {user.orders?.length || 0} Orders
                </span>
              </div>

              {user.orders?.length > 0 ? (
                <div className="space-y-4">
                  {user.orders.map((order) => (
                    <div
                      key={order.orderId || order.id}
                      className="group border border-gray-100 rounded-xl p-4 hover:border-blue-200 hover:bg-blue-50/30 transition-all duration-200"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                        <div>
                          <p className="text-xs font-bold text-blue-600 uppercase tracking-tighter">ID: {order.orderId || order.id}</p>
                          <p className="text-xs text-gray-400 font-medium">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-400 font-medium">Total Amount</p>
                          <p className="text-lg font-black text-gray-900">${order.total.toFixed(2)}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-2 bg-white border border-gray-100 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 shadow-sm"
                          >
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            {item.title} <span className="text-gray-400 font-bold ml-1">×{item.qty}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-2xl">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gray-300">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.112 11.25a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25l1.112-11.25a2.25 2.25 0 0 1 2.25-2.25h15a2.25 2.25 0 0 1 2.25 2.25Z" />
                    </svg>
                  </div>
                  <p className="text-gray-500 font-medium">You haven't placed any orders yet.</p>
                  <button className="mt-4 text-blue-600 text-sm font-bold hover:underline">Start Shopping</button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;