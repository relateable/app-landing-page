
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      {/* First div */}
      <View style={styles.divOne}>
        <Text>First Div</Text>
        <StatusBar style="auto" />
      </View>

      {/* Second div */}
      <View style={styles.divTwo}>
        <Text>Second Div</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  divOne: {
    height: '20%',
    width: '100%',
    backgroundColor: 'dodgerblue',
    alignItems: 'center',
    justifyContent: 'center',
  },

  divTwo: {
    height: '80%',
    width: '100%',
    backgroundColor: 'lightgray',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
