import React, { useEffect, useState } from "react";
import {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "./AllAPI";

const Home = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [userData, setUserData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    avatar: "",
  });

  const [editId, setEditId] = useState(null);

  const getUsers = async () => {
    try {
      const Apiresponse = await getAllProducts();
      setUsers(Apiresponse.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const handleAdd = async () => {
    try {
      const response = await addProduct(userData);

      setUsers([...users, { ...response.data, id: response.data.id }]);

      setUserData({
        first_name: "",
        last_name: "",
        email: "",
        avatar: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  // edit
  const handleEdit = (user) => {
    setUserData({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      avatar: user.avatar,
    });

    setEditId(user.id);
  };

  // del
  const handleDelete = async (id) => {
    await deleteProduct(id);

    setUsers(users.filter((user) => user.id !== id));
  };

  const filteredUsers = users.filter(
    (user) =>
      user.first_name.toLowerCase().includes(search.toLowerCase()) ||
      user.last_name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-white p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white p-5 rounded-xl shadow-sm mb-6 flex flex-col justify-between gap-4">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full"
          />
        </div>

        <div className="bg-white  shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Avatar</th>
                  <th className="p-4">First Name</th>
                  <th className="p-4">Last Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">{user.id}</td>

                    <td className="p-4">
                      <img
                        src={user.avatar}
                        className="w-11 h-11 rounded-full object-cover"
                      />
                    </td>

                    <td className="p-4">{user.first_name}</td>

                    <td className="p-4">{user.last_name}</td>

                    <td className="p-4">{user.email}</td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(user)}
                          className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(user.id)}
                          className="bg-red-100 text-red-600 px-4 py-2 rounded-lg"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-5 mt-20 rounded-xl shadow-sm mb-6">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              value={userData.first_name}
              onChange={(e) =>
                setUserData({ ...userData, first_name: e.target.value })
              }
              className="border p-3 "
            />

            <input
              type="text"
              placeholder="Last Name"
              value={userData.last_name}
              onChange={(e) =>
                setUserData({ ...userData, last_name: e.target.value })
              }
              className="border p-3 "
            />

            <input
              type="email"
              placeholder="Email"
              value={userData.email}
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
              className="border p-3 "
            />

            <input
              type="text"
              placeholder="Avatar URL"
              value={userData.avatar}
              onChange={(e) =>
                setUserData({ ...userData, avatar: e.target.value })
              }
              className="border p-3 "
            />
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="bg-red-600 text-white px-6 py-2 rounded-lg mt-4"
          >
            Add New
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
