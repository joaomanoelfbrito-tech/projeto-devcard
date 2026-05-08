import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function Cadastro() {
  const router = useRouter();
  
  // Estados dos campos
  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [anos, setAnos] = useState('');
  const [tecnologia, setTecnologia] = useState('');
  const [cor, setCor] = useState('blue'); // Padrão
  const [erros, setErros] = useState<any>({});

  const validar = () => {
    let currentErros: any = {};
    if (nome.length < 3) currentErros.nome = "Mínimo 3 caracteres";
    if (!cargo) currentErros.cargo = "Cargo obrigatório";
    if (!anos || parseInt(anos) <= 0) currentErros.anos = "Valor inválido";
    if (!tecnologia) currentErros.tecnologia = "Obrigatório";

    setErros(currentErros);
    return Object.keys(currentErros).length === 0;
  };

  const handleGerar = () => {
    if (validar()) {
      router.push({
        pathname: '/preview',
        params: { nome, cargo, empresa, anos, tecnologia, cor }
      });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastro DevCard</Text>
      
      <Text>Nome Completo*</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} />
      {erros.nome && <Text style={styles.error}>{erros.nome}</Text>}

      <Text>Anos de Experiência*</Text>
      <TextInput 
        style={styles.input} 
        keyboardType="numeric" 
        value={anos} 
        onChangeText={setAnos} 
      />
      {erros.anos && <Text style={styles.error}>{erros.anos}</Text>}

      {/* Seletor de Cores */}
      <View style={styles.colorRow}>
        <TouchableOpacity style={[styles.btnCor, {backgroundColor: 'blue'}]} onPress={() => setCor('blue')} />
        <TouchableOpacity style={[styles.btnCor, {backgroundColor: 'green'}]} onPress={() => setCor('green')} />
        <TouchableOpacity style={[styles.btnCor, {backgroundColor: 'purple'}]} onPress={() => setCor('purple')} />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleGerar}>
        <Text style={styles.buttonText}>Gerar Cartão</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 10 },
  error: { color: 'red', marginBottom: 10 },
  colorRow: { flexDirection: 'row', gap: 10, marginVertical: 20 },
  btnCor: { width: 40, height: 40, borderRadius: 20 },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold' }
});