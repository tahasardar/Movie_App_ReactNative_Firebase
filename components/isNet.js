import * as Net from 'expo-network';
export default function isNetConnect() {
    if (Net.NetworkStateType.CELLULAR || Net.NetworkStateType.WIFI) {
        return true;
    } else {
        return false;
    }
}