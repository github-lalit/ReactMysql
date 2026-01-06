import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router';

const Update = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { id } = useParams();

  const navigate = useNavigate();

  const handlerSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      alert("Email is required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Invalid email format");
      return;
    }
    
    setError('');
    setLoading(true);

    try {
      await axios.put(`http://localhost:8081/update/${id}`, { name, phone, email });
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Failed to create user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:8081/update/${id}`); 
        const result = res.data[0];
        setName(result.name)
        setPhone(result.phone)
        setEmail(result.email)
      } catch (err) {
        console.error(err);
        setError("Failed to load user");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUser();
  }, [id]);

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-50 bg-white rounded p-3'>
        <form onSubmit={handlerSubmit}>
          <div className='d-flex justify-content-between align-items-center mb-4'>
            <h2>User Update</h2> <Link to={'/'} className='btn btn-dark'>Back</Link>
          </div>
          <div className='mb-3'>
            <label htmlFor=''>Name</label>
            <input type='text' placeholder='Enter Name' value={name} className='form-control' onChange={e => setName(e.target.value)} />
          </div>
          <div className='mb-3'>
            <label htmlFor=''>Phone</label>
            <input type='text'
              inputMode='numeric' pattern='[0-9]*' 
              maxLength={10} minLength={10} 
              placeholder='Enter Phone' value={phone} className='form-control' 
              onChange={(e) => {
                if(/^\d*$/.test(e.target.value)){
                  setPhone(e.target.value)
                }
              }} />
          </div>
          <div className='mb-3'>
            <label htmlFor=''>Email</label>
            <input type='text' placeholder='Enter Email' value={email} className='form-control' onChange={e => setEmail(e.target.value)} />
          </div>
          <div className='mb-3 text-center'>
            {error && <p style={{ color: 'red' }}>{error}</p>}
      
            <button type="submit" className='btn btn-outline-primary' disabled={loading}>
              {loading ? 'Saving...' : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Update