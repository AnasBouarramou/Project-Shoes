import { TouchableOpacity, View, StyleSheet } from "react-native";
import { radius } from "../../../../constant/radius";
import { spaces } from "../../../../constant/spaces";
import { ICON_SIZE } from "../../../../constant/size";
import { Image } from "react-native";
import TextBoldL from "../../../../ui-components/texts/TextBoldL";
import { colors } from "../../../../constant/colors";
import { brands } from "../../../../data/brands";

export default function BrandItem({
  item,
  selectedBrand,
  setSelectedBrand,
  index,
}) {
  const onPressBrand = () => {
    setSelectedBrand(item.name);
  };

  return (
    <TouchableOpacity
      onPress={onPressBrand}
      style={{
        marginLeft: index === 0 ? spaces.L : 0,
        marginRight: index === brands.length - 1 ? spaces.L : 0,
      }}
    >
      {item.name === selectedBrand ? (
        <View style={styles.selectedBrandContainer}>
          <View style={styles.iconContainer}>
            <Image source={item.logo} style={styles.image} />
          </View>
          <TextBoldL style={styles.brandText}>
            {item.name.replace("-", " ")}
          </TextBoldL>
        </View>
      ) : (
        <View style={[styles.iconContainer, styles.unselectedBrandContainer]}>
          <Image source={item.logo} style={styles.image} />
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  selectedBrandContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.BLUE,
    padding: spaces.S,
    borderRadius: radius.FULL,
  },
  iconContainer: {
    backgroundColor: colors.WHITE,
    borderRadius: radius.FULL,
    padding: spaces.S,
  },
  image: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    resizeMode: "contain",
  },
  brandText: {
    color: colors.WHITE,
    marginHorizontal: spaces.M,
    textTransform: "capitalize",
  },
  unselectedBrandContainer: {
    marginTop: spaces.S,
  },
});
