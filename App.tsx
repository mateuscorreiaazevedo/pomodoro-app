import { useState } from 'react';
import { Button, Platform, StyleSheet, TextInput, View } from 'react-native';
import { createMMKV } from 'react-native-mmkv';

const storage = createMMKV({
  id: 'myStorage',
});

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  function handleSave() {
    storage.set('user', JSON.stringify({ name, email }));
    setEmail('');
    setName('');
  }

  // eslint-disable-next-line no-console
  console.log(
    Platform.OS,
    storage.getString('user') ? JSON.parse(storage.getString('user')!) : null
  );

  return (
    <View style={styles.container}>
      <TextInput placeholder="Nome" onChangeText={setName} value={name} style={styles.input} />
      <TextInput placeholder="Email" onChangeText={setEmail} value={email} style={styles.input} />
      <Button title="salvar" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 32,
    justifyContent: 'center',
    gap: 12,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
});
