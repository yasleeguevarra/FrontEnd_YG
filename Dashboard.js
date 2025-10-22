import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AddStudent from "./AddStudent";
import Homepage from "./Homepage";
import StudentList from "./StudentList";
import Confirmation from "./Confirmation";

const stack = createNativeStackNavigator();


export default function Dashboard() {
  return (
    <NavigationContainer>
      <stack.Navigator initialRouteName="Home">
        <stack.Screen name="Home" component={Homepage}/>
        <stack.Screen name="Add" component={AddStudent}/>
        <stack.Screen name="View" component={StudentList}/>
        <stack.Screen name="Confirmation" component={Confirmation}/>
      </stack.Navigator>
    </NavigationContainer>
  );
}