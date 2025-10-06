import { View, StyleSheet, TouchableOpacity } from "react-native";
import { spaces } from "../../../constant/spaces";
import TextMediumM from "../../../ui-components/texts/TextMediumM";
import TextBoldL from "../../../ui-components/texts/TextBoldL";

export default function Banner({ text }) {
  const onPress = () => {};
  return (
    <View style={styles.container}>
      <TextBoldL>{text}</TextBoldL>
      <TouchableOpacity>
        <TextMediumM blue>Voir tout</TextMediumM>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: spaces.L,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spaces.M,
  },
});
