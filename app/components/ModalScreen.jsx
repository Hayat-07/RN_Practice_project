import { Image, Modal, Pressable, Text, View } from 'react-native'
import { Button } from 'react-native-web'

const ModalScreen = ({ isModalVisible, setIsModalVisible, selectedUser: x }) => {

    console.log("ModalScreen", x);
    
    return (
        <Modal visible={isModalVisible} transparent={true} animationType="slide" onRequestClose={() => {
            Alert.alert('Modal has been closed.');
            setIsModalVisible(false);
        }}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#262e47bb' }}>
                <Pressable onPress={() => setIsModalVisible(false)} style={{ backgroundColor: '#fff', height: "70%", width: "90%", padding: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center' }}>
                    {(x === null || x === undefined) ? (
                        <View>
                            <Text style={{ fontSize: 18, color: '#000' }}>No user selected</Text>
                        </View>
                    ) : (
                        <>
                            <Image source={{ uri: x.picture.large }} style={{ width: 200, height: 200, borderRadius: 50 }} />
                            <Text style={{ fontSize: 24, color: '#000' }}>{x.name.first} {x.name.last}</Text>
                            <Text style={{ fontSize: 16, color: '#000' }}>{x.email}</Text>
                            <Text style={{ fontSize: 16, color: '#000' }}>{x.location.city}</Text>
                            <Text style={{ fontSize: 16, color: '#000' }}>{x.location.state}</Text>
                            <Text style={{ fontSize: 16, color: '#000' }}>{x.location.country}</Text>
                            <Text style={{ fontSize: 16, color: '#000' }}>{x.phone}</Text>

                        </>
                    )}

                </Pressable>
            </View>
        </Modal>
    )
}

export default ModalScreen