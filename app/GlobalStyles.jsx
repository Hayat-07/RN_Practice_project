import { Poppins_500Medium_Italic } from '@expo-google-fonts/poppins';
import { StyleSheet } from 'react-native';


// if (Poppins_500Medium_Italic) { console.log("Poppins font loaded successfully"); }
// else { console.log("Poppins font failed to load"); }

const Styles = StyleSheet.create({
container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eff5f8ff",
    padding: 16,
},
    text: {
        fontFamily: "Poppins_500Medium_Italic",
        fontSize: 48,
        fontWeight: "bold",
        color: "green",
        textAlign: "center",
        textTransform: "uppercase",
    },
});
export default Styles;