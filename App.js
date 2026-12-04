
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useState, useEffect } from 'react';

import { initDatabase } from './src/database/database';

import {
  registerUser,
  loginUser,
  updateUser,
} from './src/database/auth';

export default function App() {
  const [halaman, setHalaman] = useState('login');
  const [userAktif, setUserAktif] = useState(null);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [nama, setNama] = useState('');
  const [nomorTelepon, setNomorTelepon] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // STATE EDIT PROFIL
  const [editNama, setEditNama] = useState('');
  const [editTelepon, setEditTelepon] = useState('');

  useEffect(() => {
    try {
      initDatabase();
      console.log('Database berhasil dibuat!');
    } catch (error) {
      console.log('Database error:', error);
    }
  }, []);

  // FUNGSI REGISTRASI
  async function handleRegister() {
    const hasil = await registerUser(
      regUsername,
      regPassword,
      nama,
      nomorTelepon
    );

    Alert.alert(
      hasil.success ? 'Berhasil' : 'Gagal',
      hasil.message
    );

    if (hasil.success) {
      setRegUsername('');
      setRegPassword('');
      setNama('');
      setNomorTelepon('');
      setHalaman('login');
    }
  }

  // FUNGSI LOGIN
  async function handleLogin() {
    const hasil = await loginUser(username, password);

    if (hasil.success) {
      setUserAktif(hasil.user);
      setUsername('');
      setPassword('');
      setHalaman('home');
    } else {
      Alert.alert('Login Gagal', hasil.message);
    }
  }

  // MEMBUKA HALAMAN EDIT PROFIL
  function handleBukaEdit() {
    setEditNama(userAktif.nama);
    setEditTelepon(userAktif.nomor_telepon);
    setHalaman('edit');
  }

  // FUNGSI SIMPAN EDIT PROFIL
  async function handleUpdateProfil() {
    const hasil = await updateUser(
      userAktif.id,
      editNama,
      editTelepon
    );

    Alert.alert(
      hasil.success ? 'Berhasil' : 'Gagal',
      hasil.message
    );

    if (hasil.success) {
      setUserAktif({
        ...userAktif,
        nama: editNama.trim(),
        nomor_telepon: editTelepon.trim(),
      });

      setHalaman('profil');
    }
  }

  // HALAMAN LOGIN
  function renderLogin() {
    return (
      <View>
        <Text style={styles.title}>Welcome Back!</Text>

        <Text style={styles.subtitle}>
          Silakan login ke akun kamu
        </Text>

        <Text style={styles.label}>Username</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>LOGIN</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setHalaman('register')}
        >
          <Text style={styles.register}>
            Belum punya akun? Daftar
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // HALAMAN REGISTRASI
  function renderRegister() {
    return (
      <View>
        <Text style={styles.title}>Create Account</Text>

        <Text style={styles.subtitle}>
          Silakan isi data untuk mendaftar
        </Text>

        <Text style={styles.label}>Nama Lengkap</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan nama lengkap"
          value={nama}
          onChangeText={setNama}
        />

        <Text style={styles.label}>Nomor Telepon</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan nomor telepon"
          keyboardType="phone-pad"
          value={nomorTelepon}
          onChangeText={setNomorTelepon}
        />

        <Text style={styles.label}>Username</Text>

        <TextInput
          style={styles.input}
          placeholder="Buat username"
          autoCapitalize="none"
          value={regUsername}
          onChangeText={setRegUsername}
        />

        <Text style={styles.label}>Password</Text>

        <TextInput
          style={styles.input}
          placeholder="Buat password (minimal 6 karakter)"
          secureTextEntry
          value={regPassword}
          onChangeText={setRegPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>DAFTAR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setHalaman('login')}
        >
          <Text style={styles.register}>
            Sudah punya akun? Login
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // HALAMAN HOME
  function renderHome() {
    return (
      <View>
        <Text style={styles.title}>Home</Text>

        <Text style={styles.subtitle}>
          Selamat datang, {userAktif?.nama}!
        </Text>

        <View style={styles.profileBox}>
          <Text style={styles.profileTitle}>
            Login Berhasil!
          </Text>

          <Text style={styles.profileText}>
            Halo, {userAktif?.nama}.
          </Text>

          <Text style={styles.profileText}>
            Username: {userAktif?.username}
          </Text>

          <Text style={styles.profileText}>
            Nomor Telepon: {userAktif?.nomor_telepon}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setHalaman('profil')}
        >
          <Text style={styles.buttonText}>
            LIHAT PROFIL
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => {
            setUserAktif(null);
            setHalaman('login');
          }}
        >
          <Text style={styles.buttonText}>
            LOGOUT
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // HALAMAN PROFIL
  function renderProfil() {
    return (
      <View>
        <Text style={styles.title}>Profil Saya</Text>

        <Text style={styles.subtitle}>
          Informasi akun pengguna
        </Text>

        <View style={styles.profileBox}>
          <Text style={styles.profileTitle}>
            Data Pengguna
          </Text>

          <Text style={styles.profileText}>
            Nama: {userAktif?.nama}
          </Text>

          <Text style={styles.profileText}>
            Username: {userAktif?.username}
          </Text>

          <Text style={styles.profileText}>
            Nomor Telepon: {userAktif?.nomor_telepon}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleBukaEdit}
        >
          <Text style={styles.buttonText}>
            EDIT PROFIL
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => setHalaman('home')}
        >
          <Text style={styles.buttonText}>
            KEMBALI
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // HALAMAN EDIT PROFIL
  function renderEditProfil() {
    return (
      <View>
        <Text style={styles.title}>Edit Profil</Text>

        <Text style={styles.subtitle}>
          Ubah informasi akun kamu
        </Text>

        <Text style={styles.label}>Nama Lengkap</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan nama baru"
          value={editNama}
          onChangeText={setEditNama}
        />

        <Text style={styles.label}>Nomor Telepon</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan nomor telepon baru"
          keyboardType="phone-pad"
          value={editTelepon}
          onChangeText={setEditTelepon}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleUpdateProfil}
        >
          <Text style={styles.buttonText}>
            SIMPAN PERUBAHAN
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => setHalaman('profil')}
        >
          <Text style={styles.buttonText}>
            BATAL
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="dark" />

      {halaman === 'login' && renderLogin()}
      {halaman === 'register' && renderRegister()}
      {halaman === 'home' && renderHome()}
      {halaman === 'profil' && renderProfil()}
      {halaman === 'edit' && renderEditProfil()}
    </ScrollView>
  );
}

// STYLE APLIKASI
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFF5F8',
    justifyContent: 'center',
    padding: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#D66A91',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: '#777',
    marginBottom: 35,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#444',
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0C6D5',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    fontSize: 15,
  },

  button: {
    backgroundColor: '#D66A91',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonSecondary: {
    backgroundColor: '#B98AA0',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  register: {
    textAlign: 'center',
    color: '#D66A91',
    marginTop: 22,
    fontSize: 14,
  },

  profileBox: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0C6D5',
    marginBottom: 20,
  },

  profileTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D66A91',
    marginBottom: 15,
  },

  profileText: {
    fontSize: 15,
    color: '#444',
    marginBottom: 12,
  },
});
