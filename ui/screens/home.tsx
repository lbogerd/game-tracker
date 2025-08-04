import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useState } from "react";
import {
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { deleteGame, getGames } from "../../logic/storage";
import { Game } from "../../logic/types";
import GameItem from "../game-item";
import type { RootStackParamList } from "../nav";

type Nav = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    setLoading(true);
    const data = await getGames();
    data.sort(
      (a, b) =>
        new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime()
    );
    setGames(data);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, []);

  return (
    <View className="flex-1 bg-surface-light dark:bg-surface-dark">
      <FlatList
        data={games}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <GameItem
            game={item}
            onPress={() => navigation.navigate("Detail", { game: item })}
            onDelete={async () => {
              await deleteGame(item.id);
              load();
            }}
            isFirst={index === 0}
          />
        )}
        contentInsetAdjustmentBehavior="automatic"
        ListHeaderComponent={
          <View className="px-6 py-4">
            <Text className="text-3xl font-bold text-neutral-900 dark:text-white">
              My Games
            </Text>
            <Text className="text-base text-neutral-500 dark:text-neutral-400 mt-1">
              Track your gaming collection
            </Text>
          </View>
        }
        ListEmptyComponent={
          !loading ? (
            <View className="flex-1 items-center justify-center px-6 py-12">
              <Text className="text-6xl mb-4">🎮</Text>
              <Text className="text-xl font-semibold text-neutral-900 dark:text-white text-center">
                No games yet
              </Text>
              <Text className="text-base text-neutral-500 dark:text-neutral-400 text-center mt-2">
                Add your first game by tapping the + button below
              </Text>
            </View>
          ) : null
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#2563eb"
          />
        }
        contentContainerStyle={
          games.length === 0
            ? { flexGrow: 1, justifyContent: "center" }
            : { paddingBottom: 80 }
        }
      />
      <TouchableOpacity
        className="absolute right-6 bottom-8 w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-light to-brand items-center justify-center shadow-lg shadow-brand/30"
        onPress={() => navigation.navigate("AddGame")}
        activeOpacity={0.9}
      >
        <Text className="text-white text-3xl font-light">＋</Text>
      </TouchableOpacity>
    </View>
  );
}
