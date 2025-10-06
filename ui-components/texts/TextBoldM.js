import { StyleSheet, Text } from "react-native";
import React from "react";
import { colors } from "../../constant/colors";
import { textSize } from "../../constant/textSize";

const TextBoldM = ({ children, blue = false, style }) => {
  return (
    <Text
      style={[styles.txt, { color: blue ? colors.BLUE : colors.DARK }, style]}
    >
      {children}
    </Text>
  );
};

export default TextBoldM;

const styles = StyleSheet.create({
  txt: {
    fontFamily: "SemiBold",
    fontSize: textSize.M,
  },
});
