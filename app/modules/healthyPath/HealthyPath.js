import React, { useCallback, useEffect, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';
import {
  PERMISSIONS,
  RESULTS,
  request,
  requestNotifications,
} from 'react-native-permissions';
import { SvgXml } from 'react-native-svg';
import styled, { css } from 'styled-components/native';

import activatedSafePaths from '../../assets/svgs/activatedSafePaths';
import blueCircle from '../../assets/svgs/blueCircle';
import orangeCircle from '../../assets/svgs/orangeCircle';
import safePaths from '../../assets/svgs/safePaths';
import { PARTICIPATE } from '../../constants/storage';
import { GetStoreData, SetStoreData } from '../../helpers/General';
import BackgroundTaskServices from '../../services/BackgroundTaskService';
import LocationServices from '../../services/LocationService';
import { isPlatformiOS } from '../../Util';
import Col from '../common/Col';
import Space from '../common/Space';
import Text from '../common/Text';
import DeactivateModal from './DeactivateModal';

const containerCss = css`
  background: #52df9a;
`;

const paddingCss = css`
  padding: 0 40px;
`;

const termsCss = css`
  border-bottom-width: 1px;
  border-bottom-color: #313131;
`;

const CustomSvg = styled(SvgXml)`
  max-height: 30%;
`;

const ProtectButton = styled(RectButton)`
  background: ${props => (props.isActivated ? '#2F4AA7' : '#F1F3F3')};
  padding: 15px 80px;
  border-radius: 52px;
`;

const BackgroundSvg = styled(SvgXml)`
  position: absolute;
  left: ${props => (props.isTop ? '-30%' : '60%')};
  top: ${props => (props.isTop ? '-63%' : '20%')};
  max-width: 50%;
  transform: ${props => (props.isTop ? 'rotate(-30deg)' : 'rotate(60deg)')};
`;

const PermissionStatusEnum = {
  UNKNOWN: 0,
  GRANTED: 1,
  DENIED: 2,
};

const HealthyPath = () => {
  const [isActivated, setIsActivated] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [locationPermission, setLocationPermission] = useState(
    PermissionStatusEnum.UNKNOWN,
  );
  const [notificationPermission, setNotificationPermission] = useState(
    PermissionStatusEnum.UNKNOWN,
  );

  const requestLocation = async () => {
    let locationPermission;
    if (isPlatformiOS()) {
      locationPermission = PERMISSIONS.IOS.LOCATION_ALWAYS;
    } else {
      locationPermission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    }
    const result = await request(locationPermission);

    switch (result) {
      case RESULTS.GRANTED:
        setLocationPermission(PermissionStatusEnum.GRANTED);
        return PermissionStatusEnum.GRANTED;
      case RESULTS.UNAVAILABLE:
      case RESULTS.BLOCKED:
        setLocationPermission(PermissionStatusEnum.DENIED);
        break;
    }
  };

  const requestNotification = async () => {
    const { status } = await requestNotifications(['alert', 'badge', 'sound']);

    switch (status) {
      case RESULTS.GRANTED:
        setNotificationPermission(PermissionStatusEnum.GRANTED);
        return PermissionStatusEnum.GRANTED;
      case RESULTS.UNAVAILABLE:
      case RESULTS.BLOCKED:
        setNotificationPermission(PermissionStatusEnum.DENIED);
        break;
    }
  };

  const handleActivateLocation = useCallback(async () => {
    if (isActivated) return;

    if (!(locationPermission !== PermissionStatusEnum.UNKNOWN)) {
      const granted = await requestLocation();
      if (!granted) return;
    }

    if (!(notificationPermission !== PermissionStatusEnum.UNKNOWN)) {
      const granted = await requestNotification();
      if (!granted) return;
    }

    await SetStoreData(PARTICIPATE, 'true');
    LocationServices.start();
    setIsActivated(true);
  }, [isActivated, locationPermission, notificationPermission]);

  const handleDeactivateLocation = useCallback(async () => {
    LocationServices.stop();
    BackgroundTaskServices.stop();
    setIsActivated(false);
    setModalIsOpen(false);
  }, []);

  useEffect(() => {
    const loadIsActivated = async () => {
      const isActivatedFromStorage = await GetStoreData(PARTICIPATE);
      setIsActivated(isActivatedFromStorage === 'true');
    };
    loadIsActivated();
  }, []);

  return (
    <Col flex={1} css={containerCss}>
      <BackgroundSvg isTop xml={isActivated ? blueCircle : orangeCircle} />
      <BackgroundSvg xml={isActivated ? blueCircle : orangeCircle} />
      {modalIsOpen && (
        <DeactivateModal
          handleDeactivateLocation={handleDeactivateLocation}
          close={() => setModalIsOpen(false)}
        />
      )}
      <Col align='center' css={paddingCss}>
        <Space height={50} />
        <CustomSvg xml={isActivated ? activatedSafePaths : safePaths} />
        <Space height={40} />
        <Text align='center' size={18}>
          Você será avisado(a) ao cruzar com alguém com sintomas de COVID-19.
        </Text>
        <Space height={20} />
        <Text align='center' size={18} css={paddingCss}>
          Fique protegido(a) e ajude a proteger os outros!
        </Text>
        <Space height={20} />
        <RectButton onPress={() => {}}>
          <Text size={12} css={termsCss}>
            TERMOS DE USO
          </Text>
        </RectButton>
        <Space height={40} />
        <ProtectButton
          isActivated={isActivated}
          onPress={handleActivateLocation}>
          <Text
            weight='bold'
            size={18}
            color={isActivated ? '#F1F3F3' : '#2F4AA7'}>
            {isActivated ? 'Protegido!' : 'Proteger'}
          </Text>
        </ProtectButton>
        {isActivated && (
          <>
            <Space height={30} />
            <TouchableOpacity onPress={() => setModalIsOpen(true)}>
              <Text size={12}>DESATIVAR E APAGAR DADOS</Text>
            </TouchableOpacity>
          </>
        )}
        <Space height={50} />
      </Col>
    </Col>
  );
};

export default HealthyPath;
