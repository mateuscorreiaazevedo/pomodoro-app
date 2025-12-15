import { useState } from 'react';
import { Button, Platform, TextInput, View } from 'react-native';
import { createMMKV } from 'react-native-mmkv';
import './src/styles/globals.css';

const storage = createMMKV({
  id: 'myStorage',
});

function Input({
  onChange,
  value,
  placeholder,
}: {
  value: string;
  onChange: ((text: string) => void) | undefined;
  placeholder: string;
}) {
  return (
    <TextInput
      className="bg-zinc-100 w-full h-14 border border-zinc-300 rounded-2xl px-4 py-1"
      placeholder={placeholder}
      onChangeText={onChange}
      value={value}
    />
  );
}

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  function handleSave() {
    storage.set('user', JSON.stringify({ name, email }));
    setEmail('');
    setName('');
  }

  function handleDelete() {
    storage.remove('user');
  }

  // eslint-disable-next-line no-console
  console.log(
    Platform.OS,
    storage.getString('user') ? JSON.parse(storage.getString('user')!) : null
  );

  return (
    <View className="flex-1 justify-center px-8 gap-4">
      <Input placeholder="Nome" onChange={setName} value={name} />
      <Input placeholder="Email" onChange={setEmail} value={email} />
      <Button title="salvar" onPress={handleSave} />
      <Button title="Excluir dados" onPress={handleDelete} />
    </View>
  );
}
