import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const Profile = () => {
  const { user, updateUserDetails } = useContext(AppContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  if (!user) return null;

  const handleSave = () => {
    updateUserDetails(formData);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Account Settings
            </h1>
            <p className="text-gray-500 mt-1">
              Manage your profile information and view your order history.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-24"></div>
              <div className="px-6 pb-6">
                <div className="relative -mt-12 mb-4 w-24">
                  <div className="w-24 h-24 bg-white rounded-2xl shadow-md p-1 relative">
                    <div className="w-full h-full bg-blue-50 rounded-xl flex items-center justify-center text-3xl font-bold text-blue-600 border border-blue-100">
                      {user.username?.charAt(0).toUpperCase()}
                    </div>
                    <button
                      onClick={() =>
                        isEditing ? handleSave() : setIsEditing(true)
                      }
                      className={`absolute -bottom-2 -right-2 flex items-center justify-center w-10 h-10 rounded-xl shadow-lg border transition-all z-20 ${
                        isEditing
                          ? "bg-green-600 text-white border-green-500 hover:bg-green-700"
                          : "bg-white text-blue-600 border-gray-100 hover:bg-blue-50"
                      }`}
                      title={isEditing ? "Save Changes" : "Edit Profile"}
                    >
                      {isEditing ? (
                        // Save Icon
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2.5}
                          stroke="currentColor"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m4.5 12.75 6 6 9-13.5"
                          />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2.5}
                          stroke="currentColor"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {isEditing ? (
                  <input
                    className="text-xl font-bold text-gray-900 border-b border-blue-300 outline-none w-full"
                    value={formData.username}
                    onChange={(e) =>
                      setFormData({ ...formData, username: e.target.value })
                    }
                  />
                ) : (
                  <h2 className="text-xl font-bold text-gray-900">
                    {user.username}
                  </h2>
                )}
                <p className="text-gray-500 text-sm mb-4">{user.email}</p>

                <div className="space-y-4 pt-4 border-t border-gray-50">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Phone
                    </span>
                    {isEditing ? (
                      <input
                        className="text-sm text-gray-700 font-medium border-b border-gray-200 outline-none w-full"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-sm text-gray-700 font-medium">
                        {user.phone || "Not linked"}
                      </p>
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Bio
                    </span>
                    {isEditing ? (
                      <textarea
                        className="text-sm text-gray-600 italic border-b border-gray-200 outline-none w-full resize-none"
                        value={formData.bio}
                        onChange={(e) =>
                          setFormData({ ...formData, bio: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-sm text-gray-600 italic">
                        "{user.bio || "No bio added yet..."}"
                      </p>
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Default Address
                    </span>
                    {isEditing ? (
                      <textarea
                        className="text-sm text-gray-700 leading-relaxed border-b border-gray-200 outline-none w-full resize-none"
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {user.address}
                      </p>
                    )}
                  </div>
                </div>
                {isEditing && (
                  <button
                    onClick={() => setIsEditing(false)}
                    className="mt-4 text-xs text-gray-400 hover:text-red-500 underline"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">
                  Order History
                </h3>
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
                          <p className="text-xs font-bold text-blue-600 uppercase tracking-tighter">
                            ID: {order.orderId || order.id}
                          </p>
                          <p className="text-xs text-gray-400 font-medium">
                            {order.date}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-400 font-medium">
                            Total Amount
                          </p>
                          <p className="text-lg font-black text-gray-900">
                            ${order.total.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-2 bg-white border border-gray-100 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 shadow-sm"
                          >
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            {item.title}{" "}
                            <span className="text-gray-400 font-bold ml-1">
                              ×{item.qty}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-2xl">
                  <p className="text-gray-500 font-medium">
                    You haven't placed any orders yet.
                  </p>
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
