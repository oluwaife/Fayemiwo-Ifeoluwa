import { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert('Missing fields', 'Please fill in name, email, and message.');
      return;
    }
    Alert.alert('Message sent!', `Thanks ${name}, we'll get back to you soon.`);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ParallaxScrollView
        headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
        headerImage={
          <IconSymbol
            size={310}
            color="#808080"
            name="envelope"
            style={styles.headerImage}
          />
        }>

        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
            Contact Us
          </ThemedText>
        </ThemedView>

        <ThemedText style={styles.subtitle}>
          Fill out the form below and we'll get back to you as soon as possible.
        </ThemedText>

        <ThemedView style={styles.form}>

          <ThemedView style={styles.field}>
            <ThemedText style={styles.label}>Name *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="Your full name"
              placeholderTextColor="#888"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </ThemedView>

          <ThemedView style={styles.field}>
            <ThemedText style={styles.label}>Email *</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#888"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </ThemedView>

          <ThemedView style={styles.field}>
            <ThemedText style={styles.label}>Subject</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="What is this about?"
              placeholderTextColor="#888"
              value={subject}
              onChangeText={setSubject}
            />
          </ThemedView>

          <ThemedView style={styles.field}>
            <ThemedText style={styles.label}>Message *</ThemedText>
            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="Write your message here..."
              placeholderTextColor="#888"
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
          </ThemedView>

          <TouchableOpacity style={styles.button} onPress={handleSubmit} activeOpacity={0.85}>
            <ThemedText style={styles.buttonText}>Send Message</ThemedText>
          </TouchableOpacity>

        </ThemedView>
      </ParallaxScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 24,
  },
  form: {
    gap: 16,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#aaa',
    letterSpacing: 0.4,
  },
  input: {
    backgroundColor: '#1e1e1e',
    borderWidth: 0.5,
    borderColor: '#333',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#fff',
  },
  textarea: {
    height: 120,
    paddingTop: 12,
  },
  button: {
    backgroundColor: '#1D9E75',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
});