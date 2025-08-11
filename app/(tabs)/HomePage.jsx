


import { Text, View } from 'react-native';
import Styles from '../GlobalStyles';
import RandomUser from '../components/RandomUser';

const HomePage = () => {





    return (
        <View style={{ ...Styles.container,paddingTop: 16}}>
            <Text style={Styles.text}>Home page</Text>
            <RandomUser></RandomUser>
            




        </View>
    )
}

export default HomePage;






