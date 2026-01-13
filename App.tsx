import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  // Hardcoded metrics to unblock layout on initial render
  const initialMetrics = {
    frame: { x: 0, y: 0, width: 0, height: 0 },
    insets: { top: 0, left: 0, right: 0, bottom: 0 },
  };

  return (
    <SafeAreaProvider initialMetrics={initialMetrics} style={{ flex: 1, backgroundColor: '#E0F7FA' }}>
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Oblation Mini App</Text>
          <Text style={styles.subtitle}>SafeAreaProvider Fixed!</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Fabric + Insets</Text>
          </View>
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FCFF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    textAlign: 'center',
    margin: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
    fontSize: 18,
  },
  badge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default App;
