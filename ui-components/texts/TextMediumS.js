import { StyleSheet, Text } from "react-native";
import React from "react";
import { colors } from "../../constant/colors";
import { textSize } from "../../constant/textSize";

const TextMediumS = ({ children, blue = false }) => {
  return (
    <Text style={[styles.txt, { color: blue ? colors.BLUE : colors.DARK }]}>
      {children}
    </Text>
  );
};

export default TextMediumS;

const styles = StyleSheet.create({
  txt: {
    fontFamily: "Medium",
    fontSize: textSize.S,
  },
});
