import { NavigationContainerRef } from '@react-navigation/native';
import { ApplicationStackParamList } from '../@types/navigation';

class NavigationService {
  private navigationRef: NavigationContainerRef<ApplicationStackParamList> | null = null;

  setNavigationRef(ref: NavigationContainerRef<ApplicationStackParamList> | null) {
    this.navigationRef = ref;
  }

  navigate(name: keyof ApplicationStackParamList, params?: any) {
    if (this.navigationRef?.isReady()) {
      this.navigationRef.navigate(name, params);
    }
  }

  goBack() {
    if (this.navigationRef?.isReady() && this.navigationRef.canGoBack()) {
      this.navigationRef.goBack();
    }
  }

  reset(params: { index: number; routes: { name: keyof ApplicationStackParamList; params?: any }[] }) {
    if (this.navigationRef?.isReady()) {
      this.navigationRef.reset(params);
    }
  }
}

export default new NavigationService();