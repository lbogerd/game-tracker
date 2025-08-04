import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { addGame } from "../../logic/storage";
import { Game } from "../../logic/types";

function uuid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

const Input = ({ label, ...props }: any) => (
  <TextInput
    {...props}
    className={clsx(
      "bg-surface-light dark:bg-surface-dark rounded-2xl px-4 py-4",
      "text-base text-neutral-900 dark:text-neutral-100",
      "placeholder:text-neutral-400 dark:placeholder:text-neutral-500",
      "shadow-sm shadow-black/5 dark:shadow-black/20",
      props.multiline ? "h-32 text-top" : ""
    )}
  />
);

import clsx from "classnames";

export default function AddGameScreen({ navigation }: any) {
  const [title, setTitle] = useState("");
  const [platforms, setPlatforms] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const onSave = async () => {
    if (!title.trim()) return Alert.alert("Title is required");
    if (!releaseDate)
      return Alert.alert("Release date is required (YYYY-MM-DD)");

    const game: Game = {
      id: uuid(),
      title: title.trim(),
      platforms: platforms
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean),
      releaseDate: new Date(releaseDate),
      imageUrl: imageUrl.trim() || undefined,
      notes: notes.trim() || undefined,
      createdAt: new Date(),
    };
    setSaving(true);
    await addGame(game);
    setSaving(false);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        className="flex-1 bg-surface dark:bg-surface-dark"
        contentContainerStyle={{ padding: 24 }}
      >
        <Text className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
          Add New Game
        </Text>

        <View className="space-y-6">
          <View>
            <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 ml-1">
              Title
            </Text>
            <Input
              value={title}
              onChangeText={setTitle}
              placeholder="E.g., Elden Ring 2"
            />
          </View>

          <View>
            <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 ml-1">
              Platforms
            </Text>
            <Input
              value={platforms}
              onChangeText={setPlatforms}
              placeholder="PC, PS5, Xbox Series X"
            />
            <Text className="text-xs text-neutral-500 mt-2 ml-1">
              Separate multiple platforms with commas
            </Text>
          </View>

          <View>
            <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 ml-1">
              Release Date
            </Text>
            <Input
              value={releaseDate}
              onChangeText={setReleaseDate}
              placeholder="YYYY-MM-DD"
            />
          </View>

          <View>
            <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 ml-1">
              Cover Image
            </Text>
            <Input
              value={imageUrl}
              onChangeText={setImageUrl}
              placeholder="https://..."
              autoCapitalize="none"
            />
            <Text className="text-xs text-neutral-500 mt-2 ml-1">
              Optional: Add a URL to the game's cover image
            </Text>
          </View>

          <View>
            <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 ml-1">
              Notes
            </Text>
            <Input
              value={notes}
              onChangeText={setNotes}
              placeholder="What makes you excited about this game?"
              multiline
            />
          </View>

          <TouchableOpacity
            className={clsx(
              "mt-6 rounded-2xl py-4 items-center justify-center",
              "bg-gradient-to-r from-brand to-brand-dark",
              "shadow-lg shadow-brand/20",
              saving && "opacity-70"
            )}
            onPress={onSave}
            disabled={saving}
            activeOpacity={0.9}
          >
            <Text className="text-white font-semibold text-lg">
              {saving ? "Saving..." : "Save Game"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
