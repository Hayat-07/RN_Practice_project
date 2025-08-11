
import { SafeAreaView } from "react-native-safe-area-context";
import Styles from './GlobalStyles';
import EntryToSplash from "./components/EntryToSplash";



export default function Index() {


  return (

    <SafeAreaView style={Styles.container}>
      <EntryToSplash />
    </SafeAreaView>

  );
}











