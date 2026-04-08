import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';

import { CartContext } from '../context/CartContext';

const PICKUP_TIMES = [
  { time: '10:30', available: true },
  { time: '11:30', available: true },
  { time: '13:00', available: true },
];

export default function ProductDetailScreen({ navigation, route }) {
  const { addToCart } = useContext(CartContext);

  const product = route?.params?.product || {
    id: '1',
    name: 'French Baguette',
    price: 2.80,
    emoji: '🥖',
    description: 'Traditional French baguette with crispy crust and soft, airy interior.',
    stock: 5,
  };

  const [quantity, setQuantity] = useState(1);
  const [selectedTime, setSelectedTime] = useState('10:30');

  const total = (product.price * quantity).toFixed(2);

  const increaseQty = () => {
    if (quantity >= product.stock) {
      Alert.alert('Stock limit', 'You reached the maximum available stock');
      return;
    }
    setQuantity(quantity + 1);
  };

  const decreaseQty = () => {
    setQuantity(Math.max(1, quantity - 1));
  };

  return (
    <SafeAreaView style={styles.container}>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>

      <ScrollView>
        <View style={styles.heroSection}>
          <Text style={styles.heroEmoji}>{product.emoji}</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.description}>{product.description}</Text>
          <Text style={styles.price}>€{product.price}</Text>

          {/* STOCK */}
          <Text style={styles.stock}>Available stock: {product.stock}</Text>

          <Text style={styles.sectionLabel}>Quantity</Text>
          <View style={styles.quantityRow}>
            <TouchableOpacity style={styles.qtyBtn} onPress={decreaseQty}>
              <Text>−</Text>
            </TouchableOpacity>

            <Text style={styles.qtyValue}>{quantity}</Text>

            <TouchableOpacity style={[styles.qtyBtn, styles.qtyPlus]} onPress={increaseQty}>
              <Text style={{ color: '#fff' }}>+</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionLabel}>Pickup Time</Text>
          <View style={styles.timeRow}>
            {PICKUP_TIMES.map(slot => (
              <TouchableOpacity
                key={slot.time}
                style={[styles.timeSlot, selectedTime === slot.time && styles.timeSlotActive]}
                onPress={() => setSelectedTime(slot.time)}
              >
                <Text style={selectedTime === slot.time ? styles.timeTextActive : styles.timeText}>
                  {slot.time}
                </Text>
                <Text style={selectedTime === slot.time ? styles.availableTextActive : styles.availableText}>
                  Available
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.addToCartBtn}
          onPress={() => {
            if (quantity > product.stock) {
              Alert.alert('Error', 'Quantity exceeds available stock');
              return;
            }

            addToCart({
              ...product,
              qty: quantity,
              pickupTime: selectedTime,
              stock: product.stock,
            });

            navigation.navigate('Cart');
          }}
        >
          <Text style={styles.addToCartText}>🛒 Add to Cart - €{total}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },

  backBtn: {
    position: 'absolute',
    top: 52,
    left: 16,
    zIndex: 10,
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  backIcon: { fontSize: 24, color: '#1A1A1A' },

  heroSection: {
    backgroundColor: '#FFF4E8',
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  heroEmoji: { fontSize: 100 },

  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 120,
  },

  productName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A1A',
  },

  description: {
    fontSize: 14,
    color: '#888',
    marginTop: 8,
    lineHeight: 20,
  },

  price: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F97316',
    marginTop: 12,
  },

  stock: {
    marginTop: 6,
    color: '#16A34A',
    fontWeight: '600',
  },

  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
    marginTop: 24,
    marginBottom: 10,
    textTransform: 'uppercase',
  },

  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  qtyBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },

  qtyPlus: {
    backgroundColor: '#F97316',
    borderColor: '#F97316',
  },

  qtyValue: {
    fontSize: 18,
    fontWeight: '700',
  },

  timeRow: {
    flexDirection: 'row',
    gap: 10,
  },

  timeSlot: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    backgroundColor: '#fff',
    paddingVertical: 12,
    alignItems: 'center',
  },

  timeSlotActive: {
    backgroundColor: '#F97316',
    borderColor: '#F97316',
  },

  timeText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },

  timeTextActive: {
    color: '#fff',
  },

  availableText: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },

  availableTextActive: {
    color: '#FFE0C2',
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 32,
    backgroundColor: '#FFFBF5',
  },

  addToCartBtn: {
    backgroundColor: '#F97316',
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: 'center',
    elevation: 6,
  },

  addToCartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});