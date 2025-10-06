import { FlatList, StyleSheet } from "react-native";
import VerticalCard from "./VerticalCard";
import { shoes } from "../../../../data/shoes";
import ItemSeparator from "../../../../ui-components/separators/ListItemSeparator";
import { spaces } from "../../../../constant/spaces";

export default function ShoesList({ selectedBrand, inputValue }) {
  //const data = shoes[0].stock.filter((elem) => !elem.new);
  const data = shoes
    .find((elem) => elem.brand === selectedBrand)
    .stock.filter((item) => !item.new);

  const filteredData = inputValue
    ? data.filter((elem) =>
        elem.name.toLowerCase().includes(inputValue.toLowerCase())
      )
    : data;
  return (
    <FlatList
      data={filteredData}
      renderItem={({ item }) => <VerticalCard item={item} />}
      horizontal
      ItemSeparatorComponent={<ItemSeparator width={spaces.L} />}
      contentContainerStyle={styles.listContainer}
      showsHorizontalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: spaces.L,
  },
});
