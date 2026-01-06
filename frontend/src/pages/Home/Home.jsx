import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router';

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8081/")
      .then(res => {
        setLoading(false)
        setError('')
        setData(res.data)
      })
      .catch(err => {
        setLoading(false)
        setError(err)
      })
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (!confirmed) return;

    try {
      const res = await axios.delete(`http://localhost:8081/delete/${id}`);
      console.log(res.data.message);
      setData(prev => prev.filter(user => user.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete user. Please try again.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;


  return (
    <div className='d-flex justify-content-center align-items-center bg-dark vh-100'>
      <div className="bg-white rounder w-80 p-4">
        <div className='d-flex justify-content-between align-items-center mb-4'>
          <h2>My CRUD APP</h2> <Link to={'/create'} className='btn btn-info'>Add +</Link>
        </div>
        <table className='table'>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Phone</th>
              <th scope="col">Email</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <th scope="row">{index}</th>
                <td>{item.name}</td>
                <td>{item.phone}</td>
                <td>{item.email}</td>
                <td>
                  <Link to={`/update/${item.id}`} className='btn btn-outline-success me-2'>Update</Link>
                  <button onClick={() => handleDelete(item.id)} type='button' className='btn btn-outline-danger'>Delete</button>
                </td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Home