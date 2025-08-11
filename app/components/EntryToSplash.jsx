
import { useEffect } from "react";
import { View } from "react-native";
import Styles from '../GlobalStyles';

export default function EntryToSplash() {
    const [isSplash, setIsSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsSplash(false);
        }, 7000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            isSplash ? (<View style={{ ...Styles.container, backgroundColor: "#008a0bff" }}>
                <Image source={require('../assets/react-logo.png')} style={Styles.image} />
                <Text style={Styles.text}>SplashScreenComponent</Text>
            </View>) : (tabs)
        </>
    );
}




