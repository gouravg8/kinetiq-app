import { DayCard } from '@/components/main/DayCard';
import { StatCard } from '@/components/main/StatCard';
import { BarChart3, CalendarDays, Dumbbell, Flame } from 'lucide-react-native';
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

        <View className="flex-row flex-wrap" style={{ gap: 12 }}>
          <View style={{ flexBasis: '48%', flexGrow: 1 }}>
            <StatCard label="This Week" value="0 / 7" icon={CalendarDays} />
          </View>

          <View style={{ flexBasis: '48%', flexGrow: 1 }}>
            <StatCard label="Streak" value="0 days" icon={Flame} />
          </View>

          <View style={{ flexBasis: '48%', flexGrow: 1 }}>
            <StatCard label="Total Workouts" value="6" icon={Dumbbell} />
          </View>

          <View style={{ flexBasis: '48%', flexGrow: 1 }}>
            <StatCard label="This Month" value="3" icon={BarChart3} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
