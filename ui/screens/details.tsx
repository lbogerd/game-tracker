import { RouteProp, useRoute } from "@react-navigation/native";
import { Image, ScrollView, Text, View } from "react-native";
import { RootStackParamList } from "../nav";

export default function DetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "Detail">>();
  const { game } = route.params;

  return (
    <ScrollView
      className="flex-1 bg-surface dark:bg-surface-dark"
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      <View className="w-full aspect-[16/9] bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
        {game.imageUrl ? (
          <Image
            source={{ uri: game.imageUrl }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <View className="w-full h-full items-center justify-center">
            <Text className="text-7xl opacity-20">🎮</Text>
          </View>
        )}
      </View>

      <View className="px-6 -mt-8">
        <View className="bg-surface/80 dark:bg-surface-dark/80 backdrop-blur-lg rounded-3xl p-6 shadow-lg shadow-black/5">
          <Text className="text-3xl font-bold text-neutral-900 dark:text-white">
            {game.title}
          </Text>

          <View className="flex-row flex-wrap gap-2 mt-4">
            {game.platforms.map((platform) => (
              <View
                key={platform}
                className="px-3 py-1 bg-brand-lighter/10 dark:bg-brand-lighter/20 rounded-lg"
              >
                <Text className="text-sm font-medium text-brand dark:text-brand-lighter">
                  {platform}
                </Text>
              </View>
            ))}
          </View>

          <View className="mt-4 flex-row items-center">
            <View className="h-8 w-8 rounded-full bg-brand-lighter/10 dark:bg-brand-lighter/20 items-center justify-center mr-3">
              <Text className="text-sm">📅</Text>
            </View>
            <View>
              <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                Release Date
              </Text>
              <Text className="text-base font-medium text-neutral-900 dark:text-white">
                {new Date(game.releaseDate).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </Text>
            </View>
          </View>

          {game.notes ? (
            <View className="mt-8">
              <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
                Notes
              </Text>
              <Text className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {game.notes}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
}
