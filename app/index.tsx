import React, { useState } from "react";
import {
  View,
  Button,
  StyleSheet,
  Text,
  Modal,
  Pressable,
  TouchableOpacity,
} from "react-native";
import SearchPanel from "./searchPanel";

const App: React.FC = () => {
  const [activeTeam, setActiveTeam] = useState<"sending" | "receiving" | null>(null);
  const [selectedSendingPlayer, setSelectedSendingPlayer] = useState<string | null>(null);
  const [selectedReceivingPlayer, setSelectedReceivingPlayer] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openPanel = (team: "sending" | "receiving") => {
    setActiveTeam(team);
    setModalVisible(true);
  };

  const handleSelectPlayer = (player: string) => {
    if (activeTeam === "sending") {
      setSelectedSendingPlayer(player);
    } else if (activeTeam === "receiving") {
      setSelectedReceivingPlayer(player);
    }
    setModalVisible(false); // close modal after selection
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sending Team</Text>
      <Text style={styles.title}>Receiving Team</Text>


      <View style={styles.topPanel}>
        <TouchableOpacity style={styles.addPlayerButtonA} onPress={() => openPanel("sending")}>
          <Text style={{ color: "white", fontSize: 15, fontWeight: 'bold'}}>{selectedSendingPlayer || "Add Player"}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addPlayerButtonB} onPress={() => openPanel("receiving")}>
          <Text style={{ color: "white", fontSize: 15, fontWeight: 'bold'}}>{selectedSendingPlayer || "Add Player"}</Text>
        </TouchableOpacity>
      </View>
      
      <View
        style={{
          borderBottomColor: '#555555ff',
          borderBottomWidth: 6,
          width: '100%',
          marginTop: 10,
        }}
      />

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setModalVisible(false)}>
        </Pressable>

        <View style={styles.panel}>
          {activeTeam && (
            <SearchPanel teamSide={activeTeam} onSelectPlayer={handleSelectPlayer} />
          )}
        </View>
      </Modal>

      <View style={styles.selectedPlayers}>
        <Text>Selected Sending Player: {selectedSendingPlayer || "None"}</Text>
        <Text>Selected Receiving Player: {selectedReceivingPlayer || "None"}</Text>
      </View>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: { 
    flexDirection: "row",
    flexWrap: "wrap",
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#404040ff",
    paddingTop: 25,
   },

  title: { 
    fontSize: 16, 
    width: "50%",
    fontWeight: "bold", 
    marginBottom: 20, 
    color: "white",
    textAlign: "center",
  },

  topPanel: { 
    flexDirection: "row", 
    justifyContent: "space-around", 
    marginBottom: 20,
    width: "100%",
   },


    selectedPlayers: { marginTop: 30 },

  // Modal overlay
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)", // semi-transparent black
  },

  // Panel container
  panel: {
    position: "absolute",
    top: "25%",
    left: "5%",
    right: "5%",
    backgroundColor: "black",
    borderRadius: 10,
    padding: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  addPlayerButtonA: {
    padding: 20,
    backgroundColor: "#57718dff",
    borderRadius: 10,
  },
  addPlayerButtonB: {
    padding: 20,
    backgroundColor: "#8d5757ff",
    borderRadius: 10,
  }
});
