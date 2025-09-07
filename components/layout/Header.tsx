import { FontAwesome6 } from "@expo/vector-icons";
import { Dumbbell } from "lucide-react-native";
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type HeaderProps = {
    title?: string;
    subtitle?: string;
    onAvatarPress?: () => void;
    userAvatarUri?: string;
};

export function Header({
    title = 'Kinetiq',
    subtitle = 'Track your fitness journey',
    onAvatarPress,
    userAvatarUri,
}: HeaderProps) {
    return (
        <SafeAreaView
            edges={['top']}
            className="bg-white border-b dark:bg-black border-zinc-200 dark:border-zinc-800"
        >
            <View className="flex-row items-center justify-between px-4 py-4">
                {/* Left: Brand */}
                <View className="flex-row items-center gap-3">
                    {/* Logo: yellow square with dumbbell icon */}
                    <View className="items-center justify-center rounded-lg bg-primary-yellow h-9 w-9">
                        <Dumbbell size={18} color="#111827" />
                    </View>

                    <View className="flex-col">
                        <Text className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                            {title}
                        </Text>
                        <Text className="text-xs text-zinc-500 dark:text-zinc-400">
                            {subtitle}
                        </Text>
                    </View>
                </View>

                {/* Right: Avatar */}
                <Pressable
                    onPress={onAvatarPress}
                    className="items-center justify-center overflow-hidden rounded-full h-9 w-9 bg-zinc-200 dark:bg-zinc-800"
                >
                    {userAvatarUri ? (
                        <Image
                            source={{ uri: userAvatarUri }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    ) : (
                        <FontAwesome6 name="user" size={18} color="#6b7280" />
                    )}
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
