import { StyleSheet } from "react-native";
import { spacing, colors, typography } from "../../../themes";

export const stylesButtomStyle = StyleSheet.create({  
  button: {
    width: 40,
    height: 40,
    borderRadius: spacing.xl,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },

  buttomText: {
    color: colors.primaryLight,
    fontSize: typography.xl
  }
});