// Shared photo-library picker for check-ins (Home, Progress, Camera).
import * as ImagePicker from 'expo-image-picker';

export async function pickLibraryPhoto() {
  try {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return { ok: false, reason: 'denied' };
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.9,
    });
    if (res.canceled || !res.assets?.length) return { ok: false, reason: 'canceled' };
    return { ok: true, uri: res.assets[0].uri };
  } catch (_e) {
    return { ok: false, reason: 'error' };
  }
}
