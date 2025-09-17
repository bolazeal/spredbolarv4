// Production build - dev login tests removed
export class DevLoginTest {
  static async runAllTests() {
    console.log('Dev login tests disabled in production');
    return false;
  }
}