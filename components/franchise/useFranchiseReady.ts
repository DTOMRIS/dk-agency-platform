import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

// Keep controls inert until React can handle them, independently of storage.
export function useFranchiseReady() {
  return useSyncExternalStore(subscribe, clientReady, serverReady);
}
