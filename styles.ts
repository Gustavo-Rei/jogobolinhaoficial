import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  area: {
    flex: 1,
    backgroundColor: "#333",
    alignItems: "center",
  },
  control: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
    margin: 20,
  },
  controlText: {
    color: "#FFF",
  },
  controlButton: {
    flex: 1,
    height: 100,
    backgroundColor: "#0061FF",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "skyblue",
  },
  score: {
    position: "absolute",
    top: 50,
    alignSelf: "center",
    fontSize: 40,
    fontWeight: "bold",
    color: "white",
  },
  gameOver: {
    position: "absolute",
    top: height / 2 - 50,
    alignSelf: "center",
    fontSize: 24,
    fontWeight: "bold",
    color: "red",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 10,
  },
});
