import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../constants/api';

const getAuthHeader = async () => {
  const token = await AsyncStorage.getItem('tripcraft_token');
  return { Authorization: `Bearer ${token}` };
};

export const getSavedTrips = async () => {
  const headers = await getAuthHeader();
  return axios.get(`${API_BASE_URL}/trips`, { headers });
};

export const saveTrip = async (tripData) => {
  const headers = await getAuthHeader();
  return axios.post(`${API_BASE_URL}/trips`, tripData, { headers });
};

export const deleteTrip = async (tripId) => {
  const headers = await getAuthHeader();
  return axios.delete(`${API_BASE_URL}/trips/${tripId}`, { headers });
};
