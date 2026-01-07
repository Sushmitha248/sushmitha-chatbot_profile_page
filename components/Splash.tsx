import { View, Image, Animated, StatusBar } from "react-native";
import { useEffect, useRef } from "react";

export function Splash() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-[#0A0E14]">
      <StatusBar barStyle="light-content" backgroundColor="#0A0E14" />
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        }}
      >
        <Image
          source={require("../assets/images/logo.png")}
          className="w-28 h-28"
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
}
