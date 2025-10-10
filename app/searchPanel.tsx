import React, { useState } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import SearchInput from "./searchInput";

interface SearchPanelProps {
  teamSide: "sending" | "receiving";
  onSelectPlayer: (player: any) => void;
}

const SearchPanel: React.FC<SearchPanelProps> = ({ teamSide }) => {
  const [query, setQuery] = useState("");
  const label =
    teamSide === "sending"
      ? "Add player to sending team"
      : "Add player to receiving team";

  return (
    <View style={styles.searchPanel}>
      <Text style={styles.label}>{label}</Text>
      <SearchInput query={query} setQuery={setQuery} />
    </View>
  );
};

export default SearchPanel;

const styles = StyleSheet.create({
  searchPanel: {
    position: "relative",
    padding: 10,
    backgroundColor: "#2e2e2eff",
    width: "100%",
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  label: {
    color: "white",
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
    fontSize: 20
  },
});
