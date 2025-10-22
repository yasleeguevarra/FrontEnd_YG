import React from "react";
import { View, Text, Button } from "react-native";

export default function Homepage({ navigation }) {
    return (
        <View>
            <Button
                title="Add User"
                onPress={() => navigation.navigate("Add")}
            />
            <Button
                title="View User"
                onPress={() => navigation.navigate("View")}
            />

        </View>
    );
}