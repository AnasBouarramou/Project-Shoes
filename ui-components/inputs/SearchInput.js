import { StyleSheet, TextInput, View } from "react-native";
import { EvilIcons } from "@expo/vector-icons";
import { colors } from "../../constant/colors";
import { spaces } from "../../constant/spaces";
import { textSize } from "../../constant/textSize";
import { radius } from "../../constant/radius";
import { ICON_SIZE } from "../../constant/size";

export default function SearchInput({ placeholder, value, onChangeText }) {
  return (
    <View style={styles.inputContainer}>
      <EvilIcons
        name="search"
        size={ICON_SIZE}
        color={colors.GREY}
        style={styles.searchIcon}
      />
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.WHITE,
    marginHorizontal: spaces.L,
    borderRadius: radius.FULL,
    height: 50,
    maxWidth: 360,
  },
  searchIcon: {
    marginHorizontal: spaces.M,
  },
  input: {
    flex: 1,
    paddingVertical: spaces.S,
    paddingRight: spaces.S,
    color: colors.GREY,
    fontFamily: "Regular",
    fontSize: textSize.M,
  },
});
