import React, { Component } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  TouchableOpacity, SafeAreaView
} from 'react-native';
import KartuProfil from './components/KartuProfil';

export default class App extends Component {

  constructor(props) {
    super(props);
    this.state = {
      kodeKelas: '',
      isHadir: false,
      waktuAbsen: '',
      jamRealtime: 'Memuat jam...'
    };

    this.studentData = {
      nama: 'ilham muhammad agung kawani',
      nim: '0320240029',
      prodi: 'MAANAJAMEN INFORMATIKA - Politeknik Astra',
    };
  }

  componentDidMount() {
    console.log('[MOUNTING] Aplikasi Presensi Dibuka.');

    this.intervalJam = setInterval(() => {
      const waktu = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      this.setState({ jamRealtime: waktu });

    }, 1000);
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.isHadir === true && prevState.isHadir === false) {
      console.log(`[UPDATING] Sukses presensi pada pukul: ${this.state.waktuAbsen}`);
    }
  }

  componentWillUnmount() {
    console.log('[UNMOUNTING] Aplikasi Ditutup.');
    clearInterval(this.intervalJam);
  }

  handleAbsen = () => {
    if (this.state.kodeKelas.trim() === '') {
      alert('Masukkan kode kelas terlebih dahulu!');
      return;
    }

    this.setState({
      isHadir: true,
      waktuAbsen: this.state.jamRealtime
    });
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Sistem Presensi</Text>
          <Text style={styles.jam}>{this.state.jamRealtime}</Text>
        </View>

        {/* KARTU PROFIL */}
        <KartuProfil student={this.studentData} />

        {/* KONDISIONAL UI */}
        {!this.state.isHadir ? (
          <View style={styles.form}>
            <Text style={styles.label}>Masukkan Kode Kelas:</Text>

            <TextInput
              style={styles.input}
              placeholder="Contoh: MI-03"
              value={this.state.kodeKelas}
              onChangeText={(text) => this.setState({ kodeKelas: text })}
            />

            <TouchableOpacity
              style={styles.button}
              onPress={this.handleAbsen}
            >
              <Text style={styles.buttonText}>Konfirmasi Kehadiran</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.successBox}>
            <Text style={styles.successText}>✔ Presensi Berhasil!</Text>
            <Text style={styles.timeText}>
              Tercatat pada: {this.state.waktuAbsen}
            </Text>
            <Text style={styles.codeText}>
              Kode Terverifikasi: {this.state.kodeKelas}
            </Text>
          </View>
        )}

      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f8',
  },

  header: {
    backgroundColor: '#2d5da7',
    padding: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  jam: {
    color: '#fff',
    marginTop: 5,
  },

  form: {
    margin: 20,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
  },

  label: {
    marginBottom: 10,
    fontWeight: '600',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#2d5da7',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  successBox: {
    margin: 20,
    padding: 20,
    backgroundColor: '#d4edda',
    borderRadius: 12,
    alignItems: 'center',
  },

  successText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#155724',
  },

  timeText: {
    marginTop: 10,
    color: '#155724',
  },

  codeText: {
    marginTop: 5,
    color: '#155724',
  },
});