import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';

import QRCode from 'react-native-qrcode-svg';

export default function OrderConfirmationScreen({ navigation, route }) {

  const orderNumber = 'BF-' + Math.floor(Math.random() * 9000 + 1000);
  const pickupTime = route?.params?.pickupTime || '10:30';

  const qrValue = JSON.stringify({
    order: orderNumber,
    pickup: pickupTime,
    app: 'BreadFast',
  });

  return (
    <SafeAreaView style={styles.container}>

      {/* 🔥 SCROLL */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120, alignItems: 'center' }}
        showsVerticalScrollIndicator={false}
      >

        {/* CHECK */}
        <View style={styles.check}>
          <Text style={styles.checkText}>✓</Text>
        </View>

        <Text style={styles.title}>Order Confirmed!</Text>
        <Text style={styles.subtitle}>Show this QR code at pickup</Text>

        {/* QR REAL */}
        <View style={styles.qrBox}>
          <QRCode value={qrValue} size={180} />
        </View>

        {/* INFO */}
        <View style={styles.infoCard}>
          <Text style={styles.label}>Order Number</Text>
          <Text style={styles.value}>{orderNumber}</Text>
        </View>

        <View style={[styles.infoCard, { backgroundColor: '#F97316' }]}>
          <Text style={[styles.label, { color: '#FFE0C2' }]}>Pickup Time</Text>
          <Text style={[styles.value, { color: '#fff' }]}>
            Today, {pickupTime} AM
          </Text>
        </View>

        <View style={[styles.infoCard, { backgroundColor: '#16A34A' }]}>
          <Text style={[styles.label, { color: '#BBF7D0' }]}>Status</Text>
          <Text style={[styles.value, { color: '#fff' }]}>
            In Preparation
          </Text>
        </View>

      </ScrollView>

      {/* 🔻 BOTÓN FIJO */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.doneBtn}
          onPress={() =>
            navigation.navigate('Main', {
              screen: 'Home',
            })
          }
        >
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2EE',
  },

  check: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },

  checkText: {
    color: '#fff',
    fontSize: 32,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 10,
  },

  subtitle: {
    color: '#666',
    marginBottom: 20,
  },

  qrBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  infoCard: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 10,
  },

  label: {
    fontSize: 12,
    color: '#888',
  },

  value: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#EEF2EE',
  },

  doneBtn: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },

  doneText: {
    fontSize: 16,
    fontWeight: '600',
  },
});