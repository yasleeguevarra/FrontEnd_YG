import { View, Text, FlatList, Button } from "react-native";
import axios from "axios";
import { useState, useEffect } from "react";


export default function StudentList({ navigation }) {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000/studentapi/api/students/")
            .then((res) => {
                setUsers(res.data);
            })
            .catch((err) => {
                console.log(err);
            });

    }, []);


    return (
        <View >
            <Text>USER LIST PAGE</Text>

            <FlatList
                data={users}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View>
                        <Text>StudentID: {item.student_id}</Text>
                        <Text>Fullname: {item.full_name}</Text>
                        <Text>Course: {item.course}</Text>
                        <Text>Year Level: {item.year_level}</Text>

                    </View>
                )}

            />
        </View>
    );
}