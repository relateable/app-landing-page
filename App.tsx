
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Button,
  Alert,
  Pressable,
} from 'react-native';

import { useState } from 'react';

type Tab = 'signin' | 'login';

export default function App() {

  const showAlert = (warning: string) => {
    Alert.alert('Alert', warning);
  };

  const [activeTab, setActiveTab] = useState<Tab>('signin');

  return (
    <ScrollView style={styles.container}>

      {/* First div */}
      <View style={styles.divOne}>
        <Text>First Div</Text>
        <StatusBar style="auto" />
      </View>

      {/* Second div */}
      <View style={styles.divTwo}>

        {/* Card */}
        <View style={styles.card}>

          <Text style={styles.title}>Welcome</Text>

          {/* Tabs */}
          <View style={styles.tabContainer}>

            <Pressable
              onPress={() => setActiveTab('signin')}
              style={[
                styles.tab,
                activeTab === 'signin' && styles.activeTab
              ]}
            >
              <Text style={styles.tabText}>Sign In</Text>
            </Pressable>

            <Pressable
              onPress={() => setActiveTab('login')}
              style={[
                styles.tab,
                activeTab === 'login' && styles.activeTab
              ]}
            >
              <Text style={styles.tabText}>Login</Text>
            </Pressable>

          </View>

          {/* Tab content */}
          {activeTab === 'signin' ? (

            <View style={styles.tabContent}>
              <Text style={styles.contentTitle}>Sign In</Text>
              <Text style={styles.contentText}>
                Welcome to the Sign In page.
              </Text>
              <Button
                title="Sign In"
                onPress={() => showAlert('Sign In pressed')}
              />
            </View>

          ) : (

            <View style={styles.tabContent}>
              <Text style={styles.contentTitle}>Login</Text>
              <Text style={styles.contentText}>
                Welcome to the Login page.
              </Text>
              <Button
                title="Login"
                onPress={() => showAlert('Login pressed')}
              />
            </View>

          )}

        </View>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  divOne: {
    height: 100,
    width: '100%',
    backgroundColor: 'dodgerblue',
    alignItems: 'center',
    justifyContent: 'center',
  },

  divTwo: {
    height: 600,
    width: '100%',
    backgroundColor: 'lightgray',
    alignItems: 'center',
    justifyContent: 'center',
  },

  card: {
    height: '75%',
    width: '80%',
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    color: 'white',
    fontSize: 24,
    marginBottom: 25,
  },

  tabContainer: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 25,
  },

  tab: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    backgroundColor: 'gray',
  },

  activeTab: {
    backgroundColor: 'dodgerblue',
    borderBottomWidth: 3,
    borderBottomColor: 'white',
  },

  tabText: {
    color: 'white',
    fontWeight: 'bold',
  },

  tabContent: {
    alignItems: 'center',
    gap: 15,
  },

  contentTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  contentText: {
    color: 'white',
    fontSize: 14,
  },

});
