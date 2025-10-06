import React from "react";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../constant/colors";
import SearchSection from "./searchSection";
import ListSection from "./listSection";
import NewsSection from "./newsSection";
import { useState } from "react";
import { ScrollView } from "react-native";

export default function HomeScreen() {
  const [inputValue, setInputValue] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("nike");

  return (
    <SafeAreaView style={styles.container}>
      <View
        style={{ width: "100%", backgroundColor: "#000000", height: 60 }}
      ></View>
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <SearchSection
          inputValue={inputValue}
          setInputValue={setInputValue}
          selectedBrand={selectedBrand}
          setSelectedBrand={setSelectedBrand}
        />
        <ListSection selectedBrand={selectedBrand} inputValue={inputValue} />
        <NewsSection selectedBrand={selectedBrand} />
      </ScrollView>
      <View
        style={{ width: "100%", backgroundColor: "#000000", height: 106 }}
      ></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.LIGHT,
    justifyContent: "space-between",
  },
  scrollViewContainer: {
    flexGrow: 1,
  },
});
