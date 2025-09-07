import React from 'react';
import { Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';

const BRAND_YELLOW = 'rgb(255, 216, 77)'; // your converted OKLCH

type StatCardProps = {
  label: string;
  value: string;
  icon: LucideIcon; // Pass the actual Lucide icon component
  accentColor?: string;
};

export function StatCard({
  label,
  value,
  icon: Icon,
  accentColor = BRAND_YELLOW,
}: StatCardProps) {
  return (
    <View className="flex flex-row items-center justify-start gap-4 px-4 py-4 border rounded-2xl bg-zinc-900 border-zinc-800">
      <View className="flex items-center w-10 h-10 py-1.5 rounded-md bg-zinc-800">
        <Icon color={accentColor} size={22} strokeWidth={2} />
      </View>
      <View className="flex flex-col items-start justify-between">
        <Text className="text-zinc-400">{label}</Text>
        <Text className="text-lg font-semibold text-zinc-100">{value}</Text>
      </View>
    </View>
  );
}
