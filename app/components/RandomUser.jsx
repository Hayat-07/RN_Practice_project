import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Modal, Pressable, Text, TextInput, View } from 'react-native';
import ModalScreen from './ModalScreen';

const RandomUser = () => {
    const [fetchedUsers, setFetchedUsers] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(false);
      
    
    useEffect(() => {
        isLoading && fetchData();
        
    }, []);

    const fetchData = async () => {
        try {
            const response = await fetch('https://randomuser.me/api/?results=50')
            const data = await response.json();
            setAllUsers(data.results);
            setFetchedUsers(data.results);
            setIsLoading(false);
            // console.log(data.results);
        } catch (error) {
            setError(error);
        }
    };

    if (isLoading) {
        return <View>
            <Text>Loading...</Text>
            <ActivityIndicator size={"large"} color={"#0000ff"} />
        </View>
    }

    const inputHandler = (text) => {
        // setAllUsers();
        const inputText = text;
        const newAllUsers = allUsers.filter((x) => {
            return x.name.first.toLowerCase().includes(inputText.toLowerCase()) || x.name.last.toLowerCase().includes(inputText.toLowerCase()) || x.email.toLowerCase().includes(inputText.toLowerCase());
        });
        setAllUsers(newAllUsers);
        console.log(inputText);
        if (inputText === '') {
            setAllUsers(fetchedUsers); // Reset to original data if input is empty
        }
        
    }


    return (
        <View style={{ width: '100%',   }}>
            <Text>Random User</Text>
            <TextInput placeholder="Search" onChangeText={(text) => inputHandler(text)} style={{ width: '100%', borderWidth: 1, borderColor: '#ccc', borderRadius: 4, padding: 12, marginBottom: 16 }} />
            {/* <ModalScreen isModalVisible={isModalVisible} setIsModalVisible={setIsModalVisible} /> */}
            

           <ModalScreen isModalVisible={isModalVisible} setIsModalVisible={setIsModalVisible} selectedUser={selectedUser} />

            <FlatList
                data={allUsers}
                keyExtractor={(item) => item.login.uuid}
                renderItem={({ item }) => (
                    <Pressable onPress={ () => { setSelectedUser(item), setIsModalVisible(true), console.log("Cliked onPress") }} style={{backgroundColor: '#fff',borderRadius: 4, padding: 10, borderBottomWidth: 1, borderBottomColor: '#e9e9e9ff', flexDirection: 'row', justifyContent: 'left', alignItems: 'center', }}>
                        <Image source={{ uri: item.picture.thumbnail }} style={{ width: 56, height: 56,borderRadius:4 }} />
                        <View style={{ marginLeft: 10, flexDirection: 'column' }}>
                            <Text>{item.name.first} {item.name.last}</Text>
                            <Text>{item.email}</Text>
                            
                        </View>
                    </Pressable>
                )}
            />
        </View>



    )
}

export default RandomUser;

