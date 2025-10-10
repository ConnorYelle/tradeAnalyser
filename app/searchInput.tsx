import React from "react";
import { TextInput, StyleSheet } from "react-native";

interface SearchInputProps {
  query: string;
  setQuery: (text: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ query, setQuery }) => {
  return (
    <TextInput
      style={styles.input}
      placeholder="Search player..."
      value={query}
      onChangeText={setQuery} // matches the prop name
    />
  );
};

export default SearchInput;

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 5,
    marginTop: 15,
    width: "85%"
  },
});

