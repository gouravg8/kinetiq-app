import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

type DayCardProps = {
    dayLabel: string;            // e.g., "Sun"
    count?: number;              // e.g., 7
    highlighted?: boolean;       // controls yellow border
    onAddPress?: () => void;     // add workout handler
    disabled?: boolean;
};

export function DayCard({
    dayLabel,
    count = 0,
    highlighted = false,
    onAddPress,
    disabled = false,
}: DayCardProps) {
    const borderClass = highlighted ? 'border-primary-yellow' : 'border-zinc-800';

    return (
        <View
            className={[
                'rounded-2xl p-4 bg-zinc-900 border h-48',
                borderClass,
            ].join(' ')}
        >
            {/* Top row: Day label and count */}
            <View className="flex-row items-center justify-between mb-6">
                <Text className="font-bold text-zinc-300">{dayLabel}</Text>
                <Text className="font-bold text-zinc-400">{count}</Text>
            </View>

            {/* Center: Circular + button */}
            <View className="items-center">
                <Pressable
                    onPress={onAddPress}
                    disabled={disabled}
                    className={[
                        'h-14 w-14 rounded-full items-center justify-center',
                        disabled ? 'bg-zinc-800' : 'bg-zinc-800 active:bg-zinc-700',
                        highlighted ? 'border-2 border-primary-yellow' : 'border border-zinc-700',
                    ].join(' ')}
                    accessibilityRole="button"
                    accessibilityLabel="Add workout"
                >
                    <AntDesign
                        name="plus"
                        size={22}
                        color={highlighted ? 'rgb(255, 216, 77)' : '#a1a1aa'}
                    />
                </Pressable>

                <Text className="mt-3 text-sm text-zinc-300">Add workout</Text>
            </View>
        </View>
    );
}
