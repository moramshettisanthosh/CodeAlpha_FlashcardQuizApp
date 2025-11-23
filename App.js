import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function App() {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24 }}>What is React Native?</Text>
      {showAnswer ? (
        <Text style={{ color: 'green' }}>A way to build mobile apps using JavaScript!</Text>
      ) : null}
      <Button
        title="Show Answer"
        onPress={() => setShowAnswer(true)}
      />
    </View>
  );
}
