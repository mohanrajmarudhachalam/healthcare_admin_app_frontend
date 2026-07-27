import axios from 'axios';

//const BACKEND_URL = 'http://localhost:5000';
const BACKEND_URL = 'https://voyil-backend.onrender.com';
export const API = `${BACKEND_URL}/api`;

const ADMIN_KEY = 'voyil.admin_token';

export const getAdminToken = () => localStorage.getItem(ADMIN_KEY) || '';
export const setAdminToken = (t) => {
  if (t) localStorage.setItem(ADMIN_KEY, t);
  else localStorage.removeItem(ADMIN_KEY);
};

export const adminLogin = async (username, password) => {
  const { data } = await axios.post(`${API}/admin/login`, { 
    username,
    password 
  });
  console.log(data.token);
  
  setAdminToken(data.token);
  return data.token;
};

const headers = () => ({
  headers: {
    Authorization: `Bearer ${getAdminToken()}`
  }
});

export const adminListBookings = async ({ status, q } = {}) => {
  const { data } = await axios.get(`${API}/admin/bookings`, {
    ...headers(),
    params: { status, q },
  });
  return data;
};

export const adminUpdateStatus = async (id, status) => {
  const { data } = await axios.patch(
    `${API}/admin/bookings/${id}/status`,
    { status },
    headers()
  );
  return data;
};

export const adminStats = async () => {
  const { data } = await axios.get(`${API}/admin/stats`, headers());
  return data;
};
