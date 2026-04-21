import { View, Text, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function RecipeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>

      
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Special Menu</Text>
      </View>

      
      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>
          Ketupat and Lemang is a traditional Malay delicacy which is normally
          served together with beef or chicken rendang, and this serving is
          quite standard for many Malay houses during Hari Raya Aidilfitri.
        </Text>
      </View>

      
      <View style={styles.bottomSection}>
        <Image
          source={require('../../assets/images/ketupat41.jpg')}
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
    backgroundColor: '#5a8a6a',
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
});