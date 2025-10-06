import { StyleSheet, Text } from "react-native";
import React from "react";
import { colors } from "../../constant/colors";
import { textSize } from "../../constant/textSize";

const TextRegularM = ({ children, blue = false }) => {
  return (
    <Text style={[styles.txt, { color: blue ? colors.BLUE : colors.DARK }]}>
      {children}
    </Text>
  );
};

export default TextRegularM;

const styles = StyleSheet.create({
  txt: {
    fontFamily: "Regular",
    fontSize: textSize.M,
  },
});
