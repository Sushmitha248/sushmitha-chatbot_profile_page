import { View, Text, ScrollView } from 'react-native';

export default function ServicesScreen() {
  const services = [
    {
      name: 'AmboRapid',
      description: 'Emergency care in seconds. GPS-tracked ambulance dispatch when every second counts.',
      color: '#FFB4AB',
    },
    {
      name: 'FastMediX',
      description: 'Instant doctor appointments. Video consultations and digital prescriptions—no waiting rooms.',
      color: '#A8C5DA',
    },
    {
      name: 'PharmXPlus',
      description: 'Medicine delivery to your doorstep. Real-time tracking from pharmacy to you.',
      color: '#BCEBE2',
    },
    {
      name: 'HealthMate',
      description: 'Your 24/7 health companion. General health advice and wellness guidance.',
      color: '#D0BCFF',
    },
    {
      name: 'GoldenCare',
      description: 'Specialized elderly care support. Medication reminders and health monitoring.',
      color: '#F4B400',
    },
    {
      name: 'MindEase',
      description: 'Mental wellness support. A safe space for your mental health journey.',
      color: '#B39DDB',
    },
    {
      name: 'PetAI',
      description: 'Pet health guidance. Expert advice for your furry family members.',
      color: '#81C784',
    },
  ];

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1 px-6 pt-16" showsVerticalScrollIndicator={false}>
        <Text className="text-3xl font-bold text-white mb-2 font-titleFont">Our Services</Text>
        <Text className="text-white/60 mb-6 font-secondFont">
          7 specialized services, unified in one intelligent platform
        </Text>
        
        {services.map((service, index) => (
          <View
            key={index}
            className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 mb-4"
          >
            <View className="flex-row items-center mb-2">
              <View
                style={{ backgroundColor: service.color }}
                className="w-2 h-2 rounded-full mr-3"
              />
              <Text className="text-white text-lg font-semibold font-secondFont">
                {service.name}
              </Text>
            </View>
            <Text className="text-white/70 font-secondFont leading-relaxed">
              {service.description}
            </Text>
          </View>
        ))}
        
        <View className="h-8" />
      </ScrollView>
    </View>
  );
}
