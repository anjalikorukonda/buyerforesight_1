import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
export const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <Link to="/" className="text-blue-600">← Back</Link>
      <h2 className="text-2xl font-bold mt-4">{user.name}</h2>

      <div className="mt-4 space-y-2">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        <p><strong>Company:</strong> {user.company.name}</p>
        <p><strong>Address:</strong> {user.address.street}, {user.address.city}</p>
      </div>
    </div>
  );
};