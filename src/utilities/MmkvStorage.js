import { createMMKV } from "react-native-mmkv";

const storage = createMMKV({ id: "pbuae-storage" });

export default storage;


export const secureStorage = createMMKV({
  id: "secure-pbuae-storage",
  encryptionKey: "70b311d35130024f26cf459542f3510e",
});
