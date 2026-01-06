import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';

const Create = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!email) {
      alert('Email is requierd');
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) {
      alert('invalid email format')
      return;
    }
    setError('');
    setLoading(true);

    try {
      await axios.post('http://localhost:8081/create', { name, phone, email });
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Failed to create user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-50 bg-white rounded p-3'>
        <form onSubmit={handleSubmit}>
          <div className='d-flex justify-content-between align-items-center mb-4'>
            <h2>Add User</h2> <Link to={'/'} className='btn btn-dark'>Show all Users</Link>
          </div>
          <div className='mb-3'>
            <label htmlFor=''>Name</label>
            <input type='text' placeholder='Enter Name' className='form-control' required onChange={e => setName(e.target.value)} />
          </div>
          <div className='mb-3'>
            <label htmlFor=''>Phone</label>
            <input type='text' 
              inputMode='numeric' pattern='[0-9]*' 
              maxLength={10} minLength={10} 
              placeholder='Enter Phone' className='form-control' required 
              onChange={(e) => {
                if(/^\d*$/.test(e.target.value)){
                  setPhone(e.target.value)
                }
              }} />
          </div>
          <div className='mb-3'>
            <label htmlFor=''>Email</label>
            <input type='email' placeholder='Enter Email' className='form-control' required onChange={e => setEmail(e.target.value)} />
          </div>
          <div className='mb-3 text-center'>
            {error && <p style={{ color: 'red' }}>{error}</p>}
      
            <button type="submit" className='btn btn-outline-primary' disabled={loading}>
              {loading ? 'Saving...' : 'Create New User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Create