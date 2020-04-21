import Geolocation from '@react-native-community/geolocation';
import React, { useEffect, useState } from 'react';
import MapView, { Marker } from 'react-native-maps';

import point from '../../assets/images/point.png';
import upas from '../../constants/upas';

const InitialRegion = {
  latitude: -3.7900979,
  longitude: -38.5889876,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

const Units = () => {
  const [region, setRegion] = useState(InitialRegion);

  const getCurrentLocation = position => {
    if (position && position.coords) {
      setRegion({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      });
    }
  };

  useEffect(() => {
    Geolocation.getCurrentPosition(getCurrentLocation, error => {
      console.log('get current position error: ' + JSON.stringify(error));
    });
  }, []);

  return (
    <MapView style={{ flex: 1 }} region={region}>
      {upas.map((marker, index) => (
        <Marker key={index} coordinate={marker.coordinate} image={point} />
      ))}
    </MapView>
  );
};

export default Units;
