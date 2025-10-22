import React from "react";
import { View, Text, Button, TextInput } from "react-native";
import { useState } from "react";
import axios from "axios";

export default function AddStudent({ navigation }) {

    const [formData, setFormData] = useState({
        student_id: "",
        full_name: "",
        course: "",
        year_level: ""
    });

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
    };

    const handleSubmit = async () => {
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/studentapi/api/register/",
                formData
            )
            navigation.goBack();

        } catch (err) {
            console.log("Error")
        }
    };

    return (
        <View>
            <TextInput
                placeholder="StudentID:"
                value={formData.student_id}
                onChangeText={(text) => handleChange("student_id", text)} />

            <TextInput
                placeholder="Fullname:"
                value={formData.full_name}
                onChangeText={(text) => handleChange("full_name", text)} />

            <TextInput
                placeholder="Course:"
                value={formData.course}
                onChangeText={(text) => handleChange("course", text)} />

            <TextInput
                placeholder="Year Level:"
                value={formData.year_level}
                onChangeText={(text) => handleChange("year_level", text)} />

            <View>
                <Button
                    title="Submit"
                    onPress={() => {
                        handleSubmit();
                        navigation.navigate('Confirmation');
                    }}
                />
            </View>

        </View>
    );
}