import ReactNativeBiometrics from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics();

const BiometricService = {
  /**
   * Checks if the device even supports FaceID/TouchID
   */
  async isAvailable(): Promise<boolean> {
    const { available, error } = await rnBiometrics.isSensorAvailable();
    if (error) {
      console.error('Biometric check failed:', error);
      return false;
    }
    return available;
  },

  /**
   * The actual prompt that pops up on the screen
   */
  async authenticate(promptMessage: string = 'Confirm your identity'): Promise<boolean> {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage,
        cancelButtonText: 'Cancel',
      });
      return success;
    } catch (error) {
      console.error('Authentication error:', error);
      return false;
    }
  }
};

export default BiometricService;