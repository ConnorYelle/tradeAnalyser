import React from "react";
import { TouchableOpacity, StyleSheet, View, Text } from "react-native";

const TeamPanel: React.FC = () => {
return (
	<View style={styles.teamContainer}>
		{Array.from({ length: 10 }).map((_, index) => (
        <TouchableOpacity key={index} style={styles.teamSlots}>  {/* add onPress() that opens league panel*/}
		<Text style={styles.plusText}>+</Text>
        </TouchableOpacity>
		))}
	</View>
)};
export default TeamPanel;

const styles = StyleSheet.create({
	teamSlots: {
		borderColor: '#555555ff',
		borderWidth: 3,
		width: "47%",
		height: 100,
		justifyContent: 'center',
		borderStyle: 'dashed',
		borderRadius: 10,
		backgroundColor: '#363636ff',
		alignItems: 'center',
	},
	teamContainer: {
		flexDirection: "row",
		flexWrap: "wrap",
		justifyContent: "space-between",
		paddingHorizontal: 20,
		columnGap: 12,
		rowGap: 12,
		marginTop: 20,
	},
	plusText: {
		color: '#aaaaaaff',
		fontSize: 40,
		fontWeight: 'bold',
	}

});
