import { Tabs } from "expo-router"

export default ()=>{
    return(
        <Tabs>
            <Tabs.Screen name="HomePage" options={{ title: "Find" }} />
            <Tabs.Screen name="AddProperty" options={{ title: "Add" }} />
            <Tabs.Screen name="My" options={{ title: "My" }} />
        </Tabs>
    )
}