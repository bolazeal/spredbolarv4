import { View, TouchableOpacity } from 'react-native';
import { Icon } from '../Icon/Icon';
import { ICONS } from '../../constants/icons';
import { useNavigation } from '@react-navigation/native';

const BackHeader = () => {
  const navigation = useNavigation();
  return (
    <View style={{ width: '90%', paddingHorizontal: 25 }}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Icon name={ICONS.ARROW_LEFT_CIRCLE} size={18} style={{ color: 'white' }} />
      </TouchableOpacity>
    </View>
  );
};

export default BackHeader;
