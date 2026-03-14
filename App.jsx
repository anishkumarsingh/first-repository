import { View, Text, Button } from 'react-native';
import React from 'react';
import First from './src/components/First'



const App = () => {
  return (
    <View >
      <Text style={{fontSize:30}}>This is first Text</Text>
      <Text style={{fontSize:45}}>Tihs is seconed Text Component</Text>
      <Button title='Press Here' />
      <First />

    </View>
    
  )
}


export default App
