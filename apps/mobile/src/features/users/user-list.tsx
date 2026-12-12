import { useUsers } from "@repo/queries";
import { formatDate } from "@repo/utils";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

import { Button } from "@/components/button";

export function UserList() {
  const { data, error, isPending, refetch, isRefetching, hasNextPage, fetchNextPage } = useUsers();

  if (isPending) return <ActivityIndicator className="flex-1" />;

  if (!data) {
    return (
      <View className="flex-1 justify-center gap-4 p-4">
        <Text className="text-center text-base text-destructive">
          Could not load users: {error.message}
        </Text>
        <Button label="Try again" onPress={refetch} />
      </View>
    );
  }

  return (
    <FlatList
      className="flex-1"
      // The iOS header is translucent and overlaps the screen.
      contentInsetAdjustmentBehavior="automatic"
      data={data.pages.flatMap((page) => page.items)}
      keyExtractor={(user) => user.id}
      refreshing={isRefetching}
      onRefresh={refetch}
      onEndReached={() => {
        if (hasNextPage) void fetchNextPage();
      }}
      ListEmptyComponent={
        <Text className="p-4 text-base text-muted-foreground">
          No users yet. Add the first one below.
        </Text>
      }
      renderItem={({ item: user }) => (
        <View className="flex-row items-center justify-between gap-4 border-b border-border px-4 py-3">
          <View className="flex-1">
            <Text numberOfLines={1} className="text-base font-medium text-foreground">
              {user.name}
            </Text>
            <Text numberOfLines={1} className="text-sm text-muted-foreground">
              {user.email}
            </Text>
          </View>
          <Text className="text-sm text-muted-foreground">{formatDate(user.createdAt)}</Text>
        </View>
      )}
    />
  );
}
