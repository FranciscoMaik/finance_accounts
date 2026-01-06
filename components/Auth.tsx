import React, { useState } from 'react';
import { Alert, AppState, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { supabase } from '@/settings/supabase';

AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});

export const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    if (error) Alert.alert(error.message);
    setLoading(false);
  }
  async function signUpWithEmail() {
    setLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
    });
    if (error) Alert.alert(error.message);
    if (!session) Alert.alert('Please check your inbox for email verification!');
    setLoading(false);
  }

  return (
    <View className="flex-1 items-center justify-center">
      <View className="w-full p-4">
        <TextInput
          className="border border-gray-300 rounded-md p-2"
          onChangeText={(text) => setEmail(text)}
          value={email}
          placeholder="email@address.com"
          autoCapitalize={'none'}
        />
      </View>
      <View className="w-full p-4">
        <TextInput
          className="border border-gray-300 rounded-md p-2"
          onChangeText={(text) => setPassword(text)}
          value={password}
          placeholder="Password"
          secureTextEntry={true}
          autoCapitalize={'none'}
        />
      </View>
      <View className="w-full gap-4 p-4">
        <TouchableOpacity className="bg-blue-500 p-2 rounded-md" onPress={() => signInWithEmail()}>
          <Text className="text-white font-semibold text-center">Sign in</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-blue-500 p-2 rounded-md" onPress={() => signUpWithEmail()}>
          <Text className="text-white font-semibold text-center">Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
