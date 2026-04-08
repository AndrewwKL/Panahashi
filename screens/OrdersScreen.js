import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';

const orders = [
  {
    id: 'BE-2845',
    pickup: 'Today, 10:30 AM',
    status: 'In Preparation',
    state: 'active'
  },
  {
    id: 'BE-2846',
    pickup: 'Today, 1:00 PM',
    status: 'Ready for pickup',
    state: 'active'
  },
  {
    id: 'BE-2840',
    pickup: '20 Nov, 1:00 PM',
    status: 'Claimed',
    state: 'claimed'
  },
];

export default function OrdersScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>

      {/* CHECK ICON */}
      <View style={styles.checkCircle}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>✓</Text>
      </View>

      <Text style={styles.title}>Order Confirmed!</Text>
      <Text style={styles.subtitle}>Show this QR code at pickup</Text>

      {/* QR MOCK MÁS REAL */}
      <View style={styles.qrMock}>
        <View style={styles.qrRow}>
          <View style={styles.qrPixel}/>
          <View style={styles.qrPixel}/>
          <View style={styles.qrEmpty}/>
          <View style={styles.qrPixel}/>
          <View style={styles.qrEmpty}/>
        </View>
        <View style={styles.qrRow}>
          <View style={styles.qrEmpty}/>
          <View style={styles.qrPixel}/>
          <View style={styles.qrPixel}/>
          <View style={styles.qrEmpty}/>
          <View style={styles.qrPixel}/>
        </View>
        <View style={styles.qrRow}>
          <View style={styles.qrPixel}/>
          <View style={styles.qrEmpty}/>
          <View style={styles.qrPixel}/>
          <View style={styles.qrPixel}/>
          <View style={styles.qrEmpty}/>
        </View>
      </View>

      {/* ORDER BOX */}
      <Pressable
        style={({ pressed }) => [
          styles.orderBox,
          { backgroundColor: pressed ? '#E5E7EB' : '#F3F4F6' }
        ]}
      >
        <Text style={styles.orderText}>Order Number</Text>
        <Text style={styles.orderId}>#{item.id}</Text>
      </Pressable>

      {/* PICKUP BOX */}
      <Pressable
        style={({ pressed }) => [
          styles.pickupBox,
          { backgroundColor: pressed ? '#EA580C' : '#F97316' }
        ]}
      >
        <Text style={styles.pickupText}>Pickup Time</Text>
        <Text style={styles.pickupTime}>{item.pickup}</Text>
      </Pressable>

      {/* STATUS BOX */}
      <Pressable
        style={({ pressed }) => [
          styles.statusBox,
          {
            backgroundColor:
              item.state === 'active'
                ? (pressed ? '#16A34A' : '#22C55E')
                : (pressed ? '#6B7280' : '#9CA3AF')
          }
        ]}
      >
        <Text style={styles.statusText}>{item.status}</Text>
      </Pressable>

    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: '#F3F4F6' }}
      contentContainerStyle={{ padding: 15 }}
      data={orders}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  checkCircle: {
    backgroundColor: '#22C55E',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  subtitle: {
    fontSize: 12,
    color: '#555',
    marginBottom: 10,
  },

  /* QR */
  qrMock: {
    width: 120,
    height: 120,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    justifyContent: 'space-around',
  },
  qrRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  qrPixel: {
    width: 15,
    height: 15,
    backgroundColor: 'black',
  },
  qrEmpty: {
    width: 15,
    height: 15,
    backgroundColor: 'white',
  },

  orderBox: {
    width: '100%',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  orderText: {
    fontSize: 12,
    color: '#555',
  },
  orderId: {
    fontWeight: 'bold',
  },

  pickupBox: {
    width: '100%',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  pickupText: {
    color: 'white',
    fontSize: 12,
  },
  pickupTime: {
    color: 'white',
    fontWeight: 'bold',
  },

  statusBox: {
    width: '100%',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  statusText: {
    color: 'white',
    fontWeight: 'bold',
  },
});