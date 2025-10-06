import { View, StyleSheet } from "react-native";
import Banner from "../components/Banner";
import HorizontalCard from "./components/HorizontalCard";
import { shoes } from "../../../data/shoes";
import { spaces } from "../../../constant/spaces";

export default function NewsSection({ selectedBrand }) {
  const item = shoes
    .find((elem) => elem.brand === selectedBrand)
    .stock.find((item) => item.new);
  return (
    <View style={styles.container}>
      <Banner text="Nouveautés" />

      <HorizontalCard item={item} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 160,
    minHeight: 160,
    paddingVertical: spaces.M,
  },
});
