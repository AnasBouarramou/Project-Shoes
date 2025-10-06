import { FlatList, StyleSheet } from "react-native";
import { brands } from "../../../../data/brands";
import BrandItem from "./BrandItem";
import { spaces } from "../../../../constant/spaces";
import { useState } from "react";
import ItemSeparator from "../../../../ui-components/separators/ListItemSeparator";

export default function BrandsList({ selectedBrand, setSelectedBrand }) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={brands}
      bounces={false}
      keyExtractor={(item) => item.name}
      renderItem={({ item, index }) => (
        <BrandItem
          item={item}
          selectedBrand={selectedBrand}
          setSelectedBrand={setSelectedBrand}
          index={index}
        />
      )}
      style={styles.listContainer}
      contentContainerStyle={styles.contentContainerStyle}
      ItemSeparatorComponent={<ItemSeparator width={spaces.S} />}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    flexGrow: 0,
  },
  contentContainerStyle: {
    justifyContent: "space-between",
  },
});
