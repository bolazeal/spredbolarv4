import AsyncStorage from '@react-native-async-storage/async-storage';
import CryptoJS from 'crypto-js';

class SecurityService {
  private static instance: SecurityService;
  private readonly SECRET_KEY = 'SPRED_SECURE_KEY_2024';

  static getInstance(): SecurityService {
    if (!SecurityService.instance) {
      SecurityService.instance = new SecurityService();
    }
    return SecurityService.instance;
  }

  encrypt(data: string): string {
    return CryptoJS.AES.encrypt(data, this.SECRET_KEY).toString();
  }

  decrypt(encryptedData: string): string {
    const bytes = CryptoJS.AES.decrypt(encryptedData, this.SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  }

  async secureStore(key: string, value: any): Promise<void> {
    const encrypted = this.encrypt(JSON.stringify(value));
    await AsyncStorage.setItem(`secure_${key}`, encrypted);
  }

  async secureGet(key: string): Promise<any> {
    const encrypted = await AsyncStorage.getItem(`secure_${key}`);
    if (!encrypted) return null;
    
    try {
      const decrypted = this.decrypt(encrypted);
      return JSON.parse(decrypted);
    } catch (error) {
      console.error('Decryption failed:', error);
      return null;
    }
  }

  generateHash(data: string): string {
    return CryptoJS.SHA256(data).toString();
  }

  validateToken(token: string): boolean {
    if (!token || token.length < 10) return false;
    
    const parts = token.split('.');
    return parts.length === 3;
  }

  sanitizeInput(input: string): string {
    return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                .replace(/[<>]/g, '');
  }

  async clearSecureData(): Promise<void> {
    const keys = await AsyncStorage.getAllKeys();
    const secureKeys = keys.filter(key => key.startsWith('secure_'));
    await AsyncStorage.multiRemove(secureKeys);
  }
}

export default SecurityService;