import { View, Text, StyleSheet } from "react-native";
import { ScrollView } from "react-native";
import QRCode from "react-native-qrcode-svg";

const ProfileScreen: React.FC = () => {
  return (
    <ScrollView style={styles.profileContainer}>
    <View style={styles.profileHeader}>
      <Text style={styles.profileTitle}>Mein Profil</Text>
      <Text style={styles.customerNumber}>Kundennummer: #123456789</Text>
    </View>

    <View style={styles.profileSection}>
      <Text style={styles.sectionTitle}>Digitale KundenKarte</Text>
      
      <View style={styles.qrCodeContainer}>
        <View style={styles.qrCodeWrapper}>
          <QRCode
            value="https://www.helloagain.com/de"
            size={150}
            color="#000000"
            backgroundColor="#FFFFFF"
          />
        </View>
      </View>
    </View>

    <View style={styles.profileSection}>
      <Text style={styles.sectionTitleKontakt}>Kontakt</Text>
      <Text style={styles.contactText}>
        Bei Fragen wenden Sie sich an unseren Support:
      </Text>
      <Text style={styles.contactInfo}>📧 support@helloagain.com</Text>
      <Text style={styles.contactInfo}>📞 +43 59991 (AT)</Text>
    </View>
  </ScrollView>
  );
};

const styles = StyleSheet.create({
    profileContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
        marginBottom: 80,
      },
      profileHeader: {
        alignItems: 'center',
        marginBottom: 30,
        paddingTop: 20,
      },
      profileTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
      },
      customerNumber: {
        fontSize: 16,
        color: '#DD0303',
        fontWeight: '600',
      },
      profileSection: {
        backgroundColor: '#fff',
        padding: 20,
        marginBottom: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      },
      sectionTitleKontakt: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
      },
      sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
        textAlign: 'center',
      },
      sectionText: {
        fontSize: 16,
        color: '#666',
        lineHeight: 24,
        marginBottom: 16,
      },
      qrCodeContainer: {
        alignItems: 'center',
        marginTop: 16,
      },
      qrCodeLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 12,
      },
      qrCodeWrapper: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 12,
      },
      qrCodeDescription: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        lineHeight: 20,
      },
      contactText: {
        fontSize: 16,
        color: '#666',
        marginBottom: 12,
      },
      contactInfo: {
        fontSize: 16,
        color: '#333',
        marginBottom: 8,
        fontWeight: '500',
      },
});
export default ProfileScreen;