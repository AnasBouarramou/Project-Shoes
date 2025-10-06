import { View, StyleSheet } from "react-native";
import { spaces } from "../../../constant/spaces";
import Banner from "../components/Banner";
import ShoesList from "./components/ShoesList";

export default function ListSection({ selectedBrand, inputValue }) {
  return (
    <View style={styles.container}>
      <Banner text="Shoes popular" />
      <ShoesList selectedBrand={selectedBrand} inputValue={inputValue} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 240,
    minHeight: 340,
    paddingVertical: spaces.L,
  },
});
