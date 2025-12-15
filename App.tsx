import { MmkvService, storageService } from '@infra/services/storage';
import '@styles/globals.css';
import { useState } from 'react';
import { Button, TextInput, View } from 'react-native';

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
  const storage = storageService(new MmkvService());

  function handleSave() {
    storage.setItem('user', JSON.stringify({ name, email }));
    setEmail('');
    setName('');
  }

  function handleDelete() {
    storage.removeItem('user');
  }

  return (
    <View className="flex-1 justify-center px-8 gap-4">
      <Input placeholder="Nome" onChange={setName} value={name} />
      <Input placeholder="Email" onChange={setEmail} value={email} />
      <Button title="salvar" onPress={handleSave} />
      <Button title="Excluir dados" onPress={handleDelete} />
    </View>
  );
}
