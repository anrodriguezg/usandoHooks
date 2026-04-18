import { StyleSheet } from "react-native";
import { colors, spacing } from "../../../themes";

export const calculadoraTemplateStyles = StyleSheet.create({
 
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background
  },
  container: {
    height: 70
  },
  container2: {
    height: 50
  },
  textTitle: {
    fontSize: spacing.xl
  }

});