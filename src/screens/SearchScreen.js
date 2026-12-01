import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function SearchScreen() {
  const navigation = useNavigation();
  const [term, setTerm] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Movie Search</Text>
      <TextInput
        style={styles.input}
        placeholder="Search by name (e.g. Cars)"
        value={term}
        onChangeText={setTerm}
        autoCapitalize="none"
        returnKeyType="search"
        onSubmitEditing={() => navigation.navigate('Overview', { term })}
      />
      <Button
        title="Search"
        onPress={() => navigation.navigate('Overview', { term })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', gap: 12 },
  title: { fontSize: 22, fontWeight: '600', textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#999', padding: 12 },
});