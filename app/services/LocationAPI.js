import axios from 'axios';

const LocationAPI = axios.create({
  baseURL: 'https://dev-saude.herokuapp.com/api',
});

export default LocationAPI;
