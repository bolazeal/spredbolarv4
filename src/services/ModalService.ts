import { NavigationContainerRef, CommonActions } from '@react-navigation/native';
import { ApplicationStackParamList, ModalStackParamList } from '../@types/navigation';

class ModalService {
  private static instance: ModalService;
  private navigationRef: NavigationContainerRef<ApplicationStackParamList> | null = null;

  static getInstance(): ModalService {
    if (!ModalService.instance) {
      ModalService.instance = new ModalService();
    }
    return ModalService.instance;
  }

  setNavigationRef(ref: NavigationContainerRef<ApplicationStackParamList>) {
    this.navigationRef = ref;
  }

  private navigate(name: keyof ModalStackParamList, params?: any) {
    if (!this.navigationRef) {
      console.warn('ModalService: Navigation ref not set');
      return;
    }

    this.navigationRef.dispatch(
      CommonActions.navigate({
        name: 'ModalStack',
        params: {
          screen: name,
          params,
        },
      })
    );
  }

  // Quality Selector Modal
  showQualitySelector(videoId: string) {
    this.navigate('QualitySelector', { videoId });
  }

  // Update Dialog Modal
  showUpdateDialog(updateInfo: {
    version: string;
    title: string;
    description: string;
    features: string[];
    isRequired: boolean;
    downloadUrl?: string;
  }) {
    this.navigate('UpdateDialog', { updateInfo });
  }

  // Success Modal
  showSuccess(message: string, nextScreen?: string) {
    this.navigate('Success', { message, nextScreen });
  }

  // Generic modal navigation
  showModal<T extends keyof ModalStackParamList>(
    modalName: T,
    params: ModalStackParamList[T]
  ) {
    this.navigate(modalName, params);
  }

  // Close current modal
  closeModal() {
    if (!this.navigationRef) {
      console.warn('ModalService: Navigation ref not set');
      return;
    }

    if (this.navigationRef.canGoBack()) {
      this.navigationRef.goBack();
    }
  }

  // Close all modals and return to main app
  closeAllModals() {
    if (!this.navigationRef) {
      console.warn('ModalService: Navigation ref not set');
      return;
    }

    // Navigate back to the main stack
    this.navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      })
    );
  }

  // Check if a modal is currently open
  isModalOpen(): boolean {
    if (!this.navigationRef) {
      return false;
    }

    const state = this.navigationRef.getRootState();
    const currentRoute = state.routes[state.index];
    return currentRoute.name === 'ModalStack';
  }

  // Get current modal name if any
  getCurrentModal(): keyof ModalStackParamList | null {
    if (!this.navigationRef) {
      return null;
    }

    const state = this.navigationRef.getRootState();
    const currentRoute = state.routes[state.index];
    
    if (currentRoute.name === 'ModalStack' && currentRoute.state) {
      const modalState = currentRoute.state;
      const currentModalRoute = modalState.routes[modalState.index];
      return currentModalRoute.name as keyof ModalStackParamList;
    }

    return null;
  }
}

export default ModalService;