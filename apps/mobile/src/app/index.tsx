import { useRouter } from "expo-router";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { UserList } from "@/features/users/user-list";

export default function UsersScreen() {
  const router = useRouter();

  return (
    <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
      <UserList />
      <View className="p-4">
        <Button label="Add user" onPress={() => router.push("/users/new")} />
      </View>
    </SafeAreaView>
  );
}
