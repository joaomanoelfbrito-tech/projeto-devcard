import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function Preview() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    nome: string, cargo: string, empresa: string, anos: string, tecnologia: string, cor: string 
  }>();

  const anosNum = parseInt(params.anos);
  let nivel = "Júnior";
  let badgeColor = "#8e8e93"; // Cinza

  if (anosNum >= 6) {
    nivel = "Sênior";
    badgeColor = "#FFD700"; // Dourado
  } else if (anosNum >= 3) {
    nivel = "Pleno";
    badgeColor = "#007AFF"; // Azul
  }

  return (
    <View style={styles.container}>
      <View style={[styles.card, { backgroundColor: params.cor }]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{params.nome[0]}</Text>
        </View>
        <Text style={styles.nome}>{params.nome}</Text>
        <Text style={styles.sub}>{params.cargo} {params.empresa ? `na ${params.empresa}` : ''}</Text>
        <Text style={styles.tech}>Especialista em {params.tecnologia}</Text>
        
        <View style={[styles.badge, { backgroundColor: badgeColor }]}>
          <Text style={styles.badgeText}>{nivel}</Text>
        </View>
      </View>

      <TouchableOpacity onPress={() => router.back()} style={styles.btnSec}>
        <Text>Editar dados</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => router.replace('/sucesso')} style={styles.btnPri}>
        <Text style={{color: 'white'}}>Finalizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  card: { width: '100%', padding: 30, borderRadius: 20, alignItems: 'center', elevation: 5 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 40, color: 'white', fontWeight: 'bold' },
  nome: { color: 'white', fontSize: 24, fontWeight: 'bold', marginTop: 15 },
  sub: { color: 'white', opacity: 0.8 },
  tech: { color: 'white', marginTop: 10, fontWeight: '500' },
  badge: { marginTop: 20, paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },
  badgeText: { color: 'white', fontWeight: 'bold' },
  btnPri: { backgroundColor: '#000', padding: 15, borderRadius: 10, width: '100%', alignItems: 'center', marginTop: 10 },
  btnSec: { marginTop: 20, padding: 10 }
});