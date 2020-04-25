import BackgroundGeolocation from '@mauron85/react-native-background-geolocation';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import PushNotification from 'react-native-push-notification';

import { LOCATION_DATA, PARTICIPATE } from '../constants/storage';
import { GetStoreData, SetStoreData } from '../helpers/General';
import { isLocationsNearby as areLocationsNearby } from '../helpers/Intersect';
import { isPlatformAndroid } from '../Util';
import LocationAPI from './LocationAPI';

let isBackgroundGeolocationConfigured = false;
const LOCATION_DISABLED_NOTIFICATION = '55';

export class LocationData {
  constructor() {
    // The desired location interval, and the minimum acceptable interval
    this.locationInterval = 60000 * 5; // Time (in milliseconds) between location information polls.  E.g. 60000*5 = 5 minutes

    // minLocationSaveInterval should be shorter than the locationInterval (to avoid strange skips)
    this.minLocationSaveInterval = Math.floor(this.locationInterval * 0.8); // Minimum time between location information saves.  60000*4 = 4 minutes

    // Maximum time that we will backfill for missing data
    this.maxBackfillTime = 60000 * 60 * 24; // Time (in milliseconds).  60000 * 60 * 8 = 24 hours
  }

  getLocationData() {
    return GetStoreData(LOCATION_DATA).then(locationArrayString => {
      let locationArray = [];
      if (locationArrayString !== null) {
        locationArray = JSON.parse(locationArrayString);
      }

      return locationArray;
    });
  }

  async getPointStats() {
    const locationData = await this.getLocationData();

    let lastPoint = null;
    let firstPoint = null;
    let pointCount = 0;

    if (locationData.length) {
      lastPoint = locationData.slice(-1)[0];
      firstPoint = locationData[0];
      pointCount = locationData.length;
    }

    return {
      lastPoint,
      firstPoint,
      pointCount,
    };
  }

  saveLocation(location) {
    this.getLocationData().then(locationArray => {
      let unixtimeUTC = Math.floor(location['time']);
      let unixtimeUTC_28daysAgo = unixtimeUTC - 60 * 60 * 24 * 1000 * 28;

      if (locationArray.length >= 1) {
        let lastSaveTime = locationArray[locationArray.length - 1]['time'];
        if (lastSaveTime + this.minLocationSaveInterval > unixtimeUTC) {
          return;
        }
      }

      let curated = [];
      for (let i = 0; i < locationArray.length; i++) {
        if (locationArray[i]['time'] > unixtimeUTC_28daysAgo) {
          curated.push(locationArray[i]);
        }
      }

      if (curated.length >= 1) {
        let lastLocationArray = curated[curated.length - 1];

        let areCurrentPreviousNearby = areLocationsNearby(
          lastLocationArray['latitude'],
          lastLocationArray['longitude'],
          location['latitude'],
          location['longitude'],
        );

        let lastRecordedTime = lastLocationArray['time'];
        if (
          areCurrentPreviousNearby &&
          unixtimeUTC - lastRecordedTime < this.maxBackfillTime
        ) {
          for (
            let newTS = lastRecordedTime + this.locationInterval;
            newTS < unixtimeUTC - this.locationInterval;
            newTS += this.locationInterval
          ) {
            let lat_lon_time = {
              latitude: lastLocationArray['latitude'],
              longitude: lastLocationArray['longitude'],
              time: newTS,
            };
            curated.push(lat_lon_time);
          }
        }
      }

      let lat_lon_time = {
        latitude: location['latitude'],
        longitude: location['longitude'],
        time: unixtimeUTC,
      };
      curated.push(lat_lon_time);

      const data = [
        {
          lat: location.latitude,
          lng: location.longitude,
          time: new Date().toISOString(),
          userId: '',
        },
      ];

      console.log('[INFO] saved location:', data);

      LocationAPI.post('geolocation', JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json' },
        auth: {
          username: '98b3af6c-5028-40a4-b6b6-ee06885ef46b',
          password:
            '5KARzrdgeg9UEPKz7c2VPfd2TBrPgZsMJTxLL7X6HeP3reZzsZSqW87PbHqDF8LA',
        },
      })
        .then(() => {
          console.log('[INFO] saved location:', lat_lon_time);
        })
        .catch(err => console.log('[INFO]: error sending data to api', err));

      SetStoreData(LOCATION_DATA, curated);
    });
  }
}

export default class LocationServices {
  static start() {
    const locationData = new LocationData();

    if (isBackgroundGeolocationConfigured) {
      BackgroundGeolocation.start();
      return;
    }

    PushNotification.configure({
      onNotification: function(notification) {
        console.log('NOTIFICATION:', notification);
        notification.finish(PushNotificationIOS.FetchResult.NoData);
      },
      requestPermissions: true,
    });

    BackgroundGeolocation.configure({
      desiredAccuracy: BackgroundGeolocation.HIGH_ACCURACY,
      stationaryRadius: 5,
      distanceFilter: 5,
      notificationTitle: 'Ceará Caminhos Seguros habilitado',
      notificationText: 'Você está contribuindo com um projeto que salva vidas',
      debug: false, // when true, it beeps every time a loc is read
      startOnBoot: true,
      stopOnTerminate: false,
      locationProvider: BackgroundGeolocation.DISTANCE_FILTER_PROVIDER,
      interval: locationData.locationInterval,
      fastestInterval: locationData.locationInterval,
      activitiesInterval: locationData.locationInterval,
      activityType: 'AutomotiveNavigation',
      pauseLocationUpdates: false,
      saveBatteryOnBackground: true,
      stopOnStillActivity: false,
    });

    BackgroundGeolocation.on('location', location => {
      BackgroundGeolocation.startTask(taskKey => {
        locationData.saveLocation(location);
        BackgroundGeolocation.endTask(taskKey);
      });
    });

    if (isPlatformAndroid()) {
      BackgroundGeolocation.headlessTask(async event => {
        if (event.name === 'location' || event.name === 'stationary') {
          locationData.saveLocation(event.params);
        }
      });
    }

    BackgroundGeolocation.on('error', error => {
      console.log('[ERROR] BackgroundGeolocation error:', error);
    });

    BackgroundGeolocation.on('start', () => {
      console.log('[INFO] BackgroundGeolocation service has been started');
    });

    BackgroundGeolocation.on('authorization', status => {
      console.log(
        '[INFO] BackgroundGeolocation authorization status: ' + status,
      );

      if (status === BackgroundGeolocation.AUTHORIZED) {
        BackgroundGeolocation.start();

        BackgroundGeolocation.checkStatus(({ locationServicesEnabled }) => {
          if (!locationServicesEnabled) {
            PushNotification.localNotification({
              id: LOCATION_DISABLED_NOTIFICATION,
              title: 'Localização foi desabilitada',
              message: 'Ceará Caminhos Seguros requer serviços de localização.',
            });
            SetStoreData(PARTICIPATE, 'false');
          } else {
            PushNotification.cancelLocalNotifications({
              id: LOCATION_DISABLED_NOTIFICATION,
            });
          }
        });
      }
    });

    BackgroundGeolocation.on('background', () => {
      console.log('[INFO] App is in background');
    });

    BackgroundGeolocation.on('foreground', () => {
      console.log('[INFO] App is in foreground');
    });

    BackgroundGeolocation.on('http_authorization', () => {
      console.log('[INFO] App needs to authorize the http requests');
    });

    BackgroundGeolocation.on('stop', () => {
      PushNotification.localNotification({
        title: 'Localização foi desabilitada',
        message: 'Ceará Caminhos Seguros requer serviços de localização.',
      });
      console.log('[INFO] stop');
    });

    BackgroundGeolocation.on('stationary', () => {
      console.log('[INFO] stationary');
    });

    BackgroundGeolocation.checkStatus(status => {
      console.log(
        '[INFO] BackgroundGeolocation service is running',
        status.isRunning,
      );
      console.log(
        '[INFO] BackgroundGeolocation services enabled',
        status.locationServicesEnabled,
      );
      console.log(
        '[INFO] BackgroundGeolocation auth status: ' + status.authorization,
      );

      BackgroundGeolocation.start();
      isBackgroundGeolocationConfigured = true;
    });
  }

  static stop() {
    PushNotification.localNotification({
      title: 'Localização foi desabilitada',
      message: 'Ceará Caminhos Seguros requer serviços de localização.',
    });
    BackgroundGeolocation.removeAllListeners();
    BackgroundGeolocation.stop();
    isBackgroundGeolocationConfigured = false;
    SetStoreData(PARTICIPATE, 'false');
    SetStoreData(LOCATION_DATA, []);
  }
}
