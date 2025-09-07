import { DayCard } from '@/components/main/DayCard';
import { ScrollView, View } from 'react-native';


export default function HomeScreen() {
  return (
    <View className="items-center flex-1">
      <ScrollView
        className="w-10/12 my-4"
        contentContainerStyle={{ gap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {Array.from({ length: 7 }).map((_, index) => (
          <DayCard
            key={index}
            dayLabel="Sun"
            count={7}
          />
        ))}
      </ScrollView>
    </View>
  );
}
