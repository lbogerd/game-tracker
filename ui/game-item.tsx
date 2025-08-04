import clsx from "classnames";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Game } from "../logic/types";

export default function GameItem({
  game,
  onPress,
  onDelete,
  isFirst,
}: {
  game: Game;
  onPress: () => void;
  onDelete: () => void;
  isFirst?: boolean;
}) {
  return (
    <TouchableOpacity
      className={clsx(
        "mx-4 my-3 rounded-3xl bg-surface dark:bg-surface-dark p-4 flex-row items-center",
        "shadow-lg shadow-black/5 dark:shadow-black/30",
        isFirst && "mt-4"
      )}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {game.imageUrl ? (
        <Image
          source={{ uri: game.imageUrl }}
          className="w-20 h-20 rounded-2xl bg-neutral-200 shadow-sm"
        />
      ) : (
        <View className="w-20 h-20 rounded-2xl bg-neutral-100 dark:bg-neutral-800 shadow-sm items-center justify-center">
          <Text className="text-4xl opacity-20">🎮</Text>
        </View>
      )}
      <View className="flex-1 ml-4">
        <Text
          className="text-lg font-bold text-neutral-900 dark:text-neutral-50"
          numberOfLines={1}
        >
          {game.title}
        </Text>
        <Text
          className="text-neutral-500 dark:text-neutral-400 mt-1 text-sm"
          numberOfLines={1}
        >
          {game.platforms.join(" • ")}
        </Text>
        <Text
          className="text-neutral-400 dark:text-neutral-500 text-xs mt-1"
          numberOfLines={1}
        >
          {new Date(game.releaseDate).toLocaleDateString()}
        </Text>
      </View>
      <TouchableOpacity
        onPress={onDelete}
        className="px-3 py-2 rounded-xl bg-red-50/80 dark:bg-red-500/10"
      >
        <Text className="text-red-600 dark:text-red-400 text-xs font-semibold">
          Delete
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}
