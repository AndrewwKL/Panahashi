import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Modal,
} from 'react-native';

function Row({ icon, label, onPress }) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <View style={styles.rowLeft}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

export default function ProfileScreen({ navigation }) {
  const [logoutVisible, setLogoutVisible] = React.useState(false);

  const handleLogout = () => {
    setLogoutVisible(true);
  };

  const confirmLogout = () => {
    setLogoutVisible(false);
    navigation.replace('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* USER CARD */}
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarIcon}>👤</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>Carlos Gómez</Text>
            <Text style={styles.userEmail}>carlos.gomez@email.com</Text>
          </View>
        </View>

        {/* ACCOUNT */}
        <Text style={styles.section}>ACCOUNT</Text>

        <View style={styles.cardHighlighted}>
          <Row icon="📦" label="Order History" />
        </View>

        <View style={styles.card}>
          <Row icon="💳" label="Payment Methods" />
        </View>

        <View style={styles.card}>
          <Row icon="👤" label="Personal Info" />
        </View>

        {/* SETTINGS */}
        <Text style={styles.section}>SETTINGS</Text>

        <View style={styles.card}>
          <Row icon="🔔" label="Notifications" />
        </View>

        <View style={styles.card}>
          <Row icon="💬" label="Help & Support" />
        </View>

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* MODAL LOGOUT */}
      <Modal
        transparent={true}
        visible={logoutVisible}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Logout</Text>
            <Text style={styles.modalText}>
              Are you sure you want to logout?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setLogoutVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={confirmLogout}
              >
                <Text style={styles.acceptText}>Accept</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F3',
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 10,
  },

  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F97316',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 18,
    marginBottom: 25,
    elevation: 4,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  avatarIcon: {
    fontSize: 22,
    color: '#fff',
  },

  userName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  userEmail: {
    color: '#FFE0C2',
    fontSize: 13,
    marginTop: 2,
  },

  section: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
    marginLeft: 20,
    marginBottom: 8,
  },

  card: {
    backgroundColor: '#F8F9F8',
    marginHorizontal: 20,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  cardHighlighted: {
    backgroundColor: '#F8F9F8',
    marginHorizontal: 20,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#F59E0B',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },

  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  icon: {
    fontSize: 16,
  },

  label: {
    fontSize: 15,
    fontWeight: '500',
  },

  arrow: {
    fontSize: 20,
    color: '#9CA3AF',
  },

  logoutBtn: {
    marginHorizontal: 20,
    marginTop: 10,
    borderWidth: 1.5,
    borderColor: '#F97316',   // 🔥 naranja
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  logoutText: {
    color: '#F97316',   // 🔥 naranja
    fontWeight: '600',
    fontSize: 16,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },

  modalText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  cancelBtn: {
    marginRight: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },

  cancelText: {
    color: '#9CA3AF',
    fontWeight: '600',
  },

  acceptBtn: {
    backgroundColor: '#F97316', // 🔥 naranja
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },

  acceptText: {
    color: '#fff',
    fontWeight: '600',
  },
});