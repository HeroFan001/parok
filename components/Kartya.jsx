import React from 'react'
import { View, Text, Image, StyleSheet } from 'react-native'

export default function Kartya({ szemely }) {
  if (!szemely) return <View style={styles.kartya} />

  return (
    <View style={styles.kartya}>
      <View style={styles.keret}>
        <Image
          source={{ uri: szemely.kep }}
          style={styles.kep}
          resizeMode="contain"
        />
        <Text style={styles.nev}>{szemely.nev}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  kartya: {
    width: 170,
    height: 195,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keret: {
    width: 150,
    height: 175,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 10,
    alignItems: 'center',
    overflow: 'hidden',
  },
  kep: {
    width: 128,
    height: 128,
    marginVertical: 10,
  },
  nev: {
    width: 150,
    height: 25,
    backgroundColor: 'darkmagenta',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    lineHeight: 25,
  },
})
