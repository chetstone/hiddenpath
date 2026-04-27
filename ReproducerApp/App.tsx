import DateTimePicker from '@react-native-community/datetimepicker';
import React, {useState} from 'react';
import {
  Button,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const pickerHeight = window.height < 550 ? 170 : 216;
  const [enabled, setEnabled] = useState(false);
  const [value, setValue] = useState(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  });

  return (
    <View style={[styles.container, {paddingTop: safeAreaInsets.top + 24}]}>
      <Text style={styles.title}>Hidden Path Reproducer</Text>
      <Text style={styles.stateText}>
        Confirm is {enabled ? 'enabled' : 'disabled'}
      </Text>
      <DateTimePicker
        style={{height: pickerHeight}}
        value={value}
        mode={Platform.OS === 'ios' ? 'countdown' : 'time'}
        display="default"
        onChange={(_, nextValue) => {
          if (nextValue) {
            setValue(nextValue);
            setEnabled(true);
          }
        }}
      />
      <View style={styles.buttonContainer}>
        <Button title="Confirm" disabled={!enabled} onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
  },
  stateText: {
    fontSize: 16,
    marginBottom: 24,
  },
  buttonContainer: {
    marginTop: 24,
  },
});

export default App;
