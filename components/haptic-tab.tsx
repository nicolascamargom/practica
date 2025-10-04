import React from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import * as Haptics from "expo-haptics";

export function HapticTab(props: TouchableOpacityProps) {
  return (
    <TouchableOpacity
      {...props}
      onPress={async (e) => {
        if (props.onPress) {
          props.onPress(e);
        }
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }}
    />
  );
}
