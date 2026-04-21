import { View, Text, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>

      
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Eid Mubarak</Text>
      </View>

     
      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>
          Celebrating Hari Raya is a feast for the senses. Beyond the festive
          lights and the joyous gatherings, one of the most anticipated parts
          of Hari Raya Aidilfitri in Malaysia is the food.
        </Text>
      </View>

      
      <View style={styles.bottomSection}>
        <Image
          source={require('../../assets/images/rayawish21.jpg')}
          style={styles.image}
          resizeMode="cover"
        />
        
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#5a8a6a', // green fills whole page
  },
  titleContainer: {
    backgroundColor: '#a8a898',
    paddingVertical: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2c2c2c',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  descriptionContainer: {
    backgroundColor: '#f2b8b8',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  description: {
    fontSize: 13,
    fontWeight: '800',
    color: '#2c2c2c',
    textAlign: 'left',
    lineHeight: 20,
  },
  bottomSection: {
        flex: 1,
        backgroundColor: '#5a8a6a',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 8,
    },
  footerTextContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#f2b8b8',
  },
  footerText: {
    fontSize: 13,
    color: '#2c2c2c',
    textAlign: 'center',
    lineHeight: 20,
  },
});