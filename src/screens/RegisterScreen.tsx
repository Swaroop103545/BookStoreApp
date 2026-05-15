import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCredentials, setError, setLoading } from '../redux/reducers/authSlice'
import { RootState, AppDispatch } from '../redux/store'

const RegisterScreen = ({ navigation }: any) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
  const [genres, setGenres] = useState('')
  const dispatch = useDispatch<AppDispatch>()
  const { isLoading, error } = useSelector((state: RootState) => state.auth)

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !age.trim() || !genres.trim()) {
      dispatch(setError('Please fill in all fields'))
      return
    }

    const parsedAge = Number(age)
    if (Number.isNaN(parsedAge) || parsedAge <= 0) {
      dispatch(setError('Please enter a valid age'))
      return
    }

    dispatch(setLoading(true))
    const userProfile = {
      uid: email.trim().toLowerCase(),
      email: email.trim().toLowerCase(),
      displayName: name.trim(),
      age: parsedAge,
      genres: genres.split(',').map((g) => g.trim()).filter(Boolean),
      createdAt: Date.now(),
      currentStreak: 0,
      longestStreak: 0,
      totalBooksRead: 0,
      totalPagesRead: 0,
      lastReadDate: null,
      badges: [],
    }

    dispatch(setCredentials(userProfile))
    dispatch(setLoading(false))
    navigation.replace('Home')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Get Started</Text>
      <Text style={styles.subtitle}>Tell us a little about yourself</Text>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
          editable={!isLoading}
          autoCapitalize="words"
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          editable={!isLoading}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Age"
          value={age}
          onChangeText={setAge}
          editable={!isLoading}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Favorite genres (comma separated)"
          value={genres}
          onChangeText={setGenres}
          editable={!isLoading}
          autoCapitalize="words"
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity
          style={[styles.registerButton, isLoading && styles.disabledButton]}
          onPress={handleRegister}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Continue</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  formContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 25,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 15,
    paddingLeft: 15,
    borderRadius: 8,
    fontSize: 14,
    backgroundColor: '#f9f9f9',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 12,
    marginBottom: 10,
    fontWeight: '500',
  },
  registerButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  linkText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
  },
  linkBold: {
    color: '#007AFF',
    fontWeight: '600',
  },
})

export default RegisterScreen