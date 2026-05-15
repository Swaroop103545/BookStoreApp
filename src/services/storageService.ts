import * as Keychain from 'react-native-keychain';

export const getSecureToken = async (): Promise<string | null> => {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: 'com.bookstoreapp',
    });

    if(credentials){
      return credentials.password;
    }
    return null;
  } catch (error) {
    console.error('Error getting secure token:', error);
    return null;
  }
}

export const saveSecureToken = async (token: string): Promise<void> => {
  try {
    await Keychain.setGenericPassword('secure_token', token, {
      service: 'com.bookstoreapp',
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY_OR_DEVICE_PASSCODE,
    });
  } catch (error) {
    console.error('Error saving secure token:', error);
  }
}