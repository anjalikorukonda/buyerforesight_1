 import React, { useEffect, useState } from "react";
 import { useParams, Link } from "react-router-dom";
 
 export const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "name", direction: "asc" });

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
      );

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const aVal = a[sortConfig.key].toLowerCase();
    const bVal = b[sortConfig.key].toLowerCase();

    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">User Directory</h1>

      <input
        type="text"
        placeholder="Search by name or email"
        className="border p-2 mb-4 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
        <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th onClick={() => handleSort("name")} className="cursor-pointer p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Phone</th>
            <th onClick={() => handleSort("company")} className="cursor-pointer p-2">Company</th>
          </tr>
        </thead>
        <tbody>
          {sortedUsers.map((user) => (
            <tr key={user.id} className="border-t hover:bg-gray-100">
              <td className="p-2">
                <Link to={`/user/${user.id}`} className="text-blue-600">
                  {user.name}
                </Link>
              </td>
              <td className="p-2">{user.email}</td>
              <td className="p-2">{user.phone}</td>
              <td className="p-2">{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
