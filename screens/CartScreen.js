import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';

import { CartContext } from '../context/CartContext';

export default function CartScreen({ navigation }) {
  const { cart, updateQty, removeItem } = useContext(CartContext);

  const grouped = cart.reduce((acc, item) => {
    if (!acc[item.pickupTime]) acc[item.pickupTime] = [];
    acc[item.pickupTime].push(item);
    return acc;
  }, {});

  const total = cart
    .reduce((sum, item) => sum + item.price * item.qty, 0)
    .toFixed(2);

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Your Cart</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        {Object.keys(grouped).length === 0 ? (
          <Text style={styles.empty}>Your cart is empty</Text>
        ) : (
          Object.keys(grouped).map(time => (
            <View key={time}>

              {grouped[time].map(item => (
                <View key={item.id + time} style={styles.card}>

                  <View style={styles.iconBox}>
                    <Text style={styles.emoji}>{item.emoji}</Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.price}>€{item.price}</Text>

                    <View style={styles.qtyRow}>
                      <TouchableOpacity
                        style={styles.qtyBtn}
                        onPress={() => updateQty(item.id, time, item.qty - 1)}
                      >
                        <Text>−</Text>
                      </TouchableOpacity>

                      <Text style={styles.qty}>{item.qty}</Text>

                      <TouchableOpacity
                        style={[styles.qtyBtn, styles.qtyPlus]}
                        onPress={() => updateQty(item.id, time, item.qty + 1)}
                      >
                        <Text style={{ color: '#fff' }}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => removeItem(item.id, time)}
                  >
                    <Text style={styles.remove}>✕</Text>
                  </TouchableOpacity>

                </View>
              ))}

              <View style={styles.timeBox}>
                <Text style={styles.timeLabel}>Pickup Time</Text>
                <Text style={styles.timeValue}>Today, {time} AM</Text>
              </View>

            </View>
          ))
        )}
      </ScrollView>

      {/* 🔥 BOTÓN FUNCIONAL */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.total}>€{total}</Text>
        </View>

        <TouchableOpacity
          style={styles.payBtn}
          onPress={() => {
            const firstItem = cart[0];

            navigation.navigate('OrderConfirmation', {
              pickupTime: firstItem?.pickupTime || '10:30',
            });
          }}
        >
          <Text style={styles.payText}>💳 Proceed to Payment</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 10,
  },

  back: { fontSize: 24 },

  title: { fontSize: 20, fontWeight: '700' },

  empty: { textAlign: 'center', marginTop: 50, color: '#888' },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 2,
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#FFF4E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  emoji: { fontSize: 24 },

  name: { fontWeight: '600', fontSize: 15 },

  price: {
    color: '#F97316',
    marginTop: 4,
    fontWeight: '600',
  },

  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 10,
  },

  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },

  qtyPlus: {
    backgroundColor: '#F97316',
    borderColor: '#F97316',
  },

  qty: { fontWeight: '600' },

  removeBtn: { marginLeft: 10 },

  remove: { fontSize: 16, color: '#aaa' },

  timeBox: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#FFF4E8',
    borderWidth: 1,
    borderColor: '#F97316',
  },

  timeLabel: {
    color: '#F97316',
    fontSize: 12,
    fontWeight: '500',
  },

  timeValue: {
    fontWeight: '700',
    marginTop: 4,
    fontSize: 14,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#eee',
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  totalLabel: { fontSize: 14 },

  total: { fontSize: 18, fontWeight: '700' },

  payBtn: {
    backgroundColor: '#F97316',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 4,
  },

  payText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});