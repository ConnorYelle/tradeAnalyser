import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Team A */}
      <View style={styles.teamBlock}>
        <Text style={styles.teamNameText}>Team A</Text>
        <TouchableOpacity style={styles.button} onPress={() => alert("Add Player to Team A")}>
          <Text style={styles.buttonText}>Add Player</Text>
        </TouchableOpacity>
      </View>

      {/* Team B */}
      <View style={styles.teamBlock}>
        <Text style={styles.teamNameText}>Team B</Text>
        <TouchableOpacity style={styles.button} onPress={() => alert("Add Player to Team B")}>
          <Text style={styles.buttonText}>Add Player</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",  
    justifyContent: "space-around",
    backgroundColor: "#9a9a9aff",
    padding: 20,
  },
  teamBlock: {
    alignItems: "center", 
  },
  teamNameText: {
    fontFamily: "Arial",
    fontWeight: "bold",
    fontSize: 20,
    color: "white",
    marginBottom: 10,               
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
