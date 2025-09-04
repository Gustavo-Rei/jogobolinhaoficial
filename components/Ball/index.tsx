import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";

type BallProps = {
  style?: ViewStyle | ViewStyle[];
};

export default function Ball({ style }: BallProps) {
  return <View style={[styles.ball, style]} />;
}

const styles = StyleSheet.create({
  ball: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "yellow",
  },
});
