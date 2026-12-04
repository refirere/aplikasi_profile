
import db from './database';
import bcrypt from 'bcryptjs';
import * as Crypto from 'expo-crypto';

// Menghubungkan bcrypt dengan sumber angka acak dari Expo
bcrypt.setRandomFallback((length) => {
  return Crypto.getRandomBytes(length);
});

// FUNGSI REGISTRASI
export async function registerUser(username, password, nama, nomor_telepon) {
  try {
    if (!username || !password || !nama || !nomor_telepon) {
      return {
        success: false,
        message: 'Semua data wajib diisi!',
      };
    }

    if (password.length < 6) {
      return {
        success: false,
        message: 'Password minimal 6 karakter!',
      };
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    db.runSync(
      `INSERT INTO users (username, nama, password, nomor_telepon)
       VALUES (?, ?, ?, ?)`,
      [
        username.trim(),
        nama.trim(),
        hashedPassword,
        nomor_telepon.trim(),
      ]
    );

    return {
      success: true,
      message: 'Registrasi berhasil!',
    };
  } catch (error) {
    if (error.message?.includes('UNIQUE')) {
      return {
        success: false,
        message: 'Username sudah digunakan!',
      };
    }

    console.log('Registrasi error:', error);

    return {
      success: false,
      message: 'Registrasi gagal!',
    };
  }
}

// FUNGSI LOGIN
export async function loginUser(username, password) {
  try {
    if (!username || !password) {
      return {
        success: false,
        message: 'Username dan password wajib diisi!',
      };
    }

    const user = db.getFirstSync(
      'SELECT * FROM users WHERE username = ?',
      [username.trim()]
    );

    if (!user) {
      return {
        success: false,
        message: 'Username tidak ditemukan!',
      };
    }

    const passwordCocok = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordCocok) {
      return {
        success: false,
        message: 'Password salah!',
      };
    }

    return {
      success: true,
      message: 'Login berhasil!',
      user: {
        id: user.id,
        username: user.username,
        nama: user.nama,
        nomor_telepon: user.nomor_telepon,
      },
    };
  } catch (error) {
    console.log('Login error:', error);

    return {
      success: false,
      message: 'Terjadi kesalahan saat login!',
    };
  }
}

// FUNGSI EDIT PROFIL
export async function updateUser(id, nama, nomor_telepon) {
  try {
    if (!nama?.trim() || !nomor_telepon?.trim()) {
      return {
        success: false,
        message: 'Nama dan nomor telepon wajib diisi!',
      };
    }

    const hasil = db.runSync(
      `UPDATE users
       SET nama = ?, nomor_telepon = ?
       WHERE id = ?`,
      [
        nama.trim(),
        nomor_telepon.trim(),
        id,
      ]
    );

    if (hasil.changes === 0) {
      return {
        success: false,
        message: 'Data pengguna tidak ditemukan!',
      };
    }

    return {
      success: true,
      message: 'Profil berhasil diperbarui!',
    };
  } catch (error) {
    console.log('Edit profil error:', error);

    return {
      success: false,
      message: 'Gagal memperbarui profil!',
    };
  }
}
