// frontend/App.js

import React, { useState } from 'react';
import { StyleSheet, View, Text, ActivityIndicator, Alert, TextInput, TouchableOpacity } from 'react-native';
import axios from 'axios';

// ÖNEMLİ: Kendi Bilgisayarınızın Yerel IP Adresini Buraya Girin!
// Örn: 'http://192.168.1.50:8000'
const API_URL = 'http://10.0.2.2:8000'; // BURAYI DÜZENLE! 

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Giriş İşlemi Fonksiyonu
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Hata", "Lütfen tüm alanları doldurun.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/login`, {
        email: email,
        password: password
      });

      // API'dan başarılı cevap gelirse
      if (response.data.success) {
        setIsLoggedIn(true);
        Alert.alert("Başarılı", response.data.message);
      }

    } catch (error) {
      // API'dan hata (401) gelirse veya sunucuya bağlanılamazsa
      const errorMessage = error.response?.data?.detail || "Sunucuya bağlanılamadı.";
      Alert.alert("Giriş Başarısız", errorMessage);
      console.error("Giriş Hatası:", error);
    } finally {
      setLoading(false);
    }
  };

  if (isLoggedIn) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>💝 Hoş Geldiniz! 💝</Text>
        <Text style={styles.infoText}>Giriş başarılı. Token'ınız: fake-jwt-token-12345</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={() => setIsLoggedIn(false)}>
            <Text style={styles.buttonText}>Çıkış Yap</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Kullanıcı Girişi</Text>

      <TextInput
        style={styles.input}
        placeholder="E-posta"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Şifre"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity 
        style={styles.button} 
        onPress={handleLogin} 
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Giriş Yap</Text>
        )}
      </TouchableOpacity>
      
      <Text style={styles.infoText}>Test Kullanıcısı: user@example.com / sifre123</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fbb9e0ff',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
    color: '#333333ff',
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#f91ca1ff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#f91ca1ff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  infoText: {
    marginTop: 20,
    textAlign: 'center',
    color: '#6c757d',
    fontSize: 12,
  }
});