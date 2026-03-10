import React, { useState, useEffect, useRef } from 'react'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import Kartya from './components/Kartya'

const LANYOK_URL = 'https://barsonyj.github.io/json/parok/lanyok.json'
const FIUK_URL   = 'https://barsonyj.github.io/json/parok/fiuk.json'

const KARTYA_MAGASSAG = 195

export default function App() {
  const [lanyok, setLanyok] = useState([])
  const [fiuk,   setFiuk]   = useState([])
  const [parok,  setParok]  = useState([])

  // A görgetési pozíciókból számított indexek
  const [lanyIndex, setLanyIndex] = useState(0)
  const [fiuIndex,  setFiuIndex]  = useState(0)

  const parokScrollRef = useRef(null)

  useEffect(() => {
    fetch(LANYOK_URL).then(r => r.json()).then(setLanyok)
    fetch(FIUK_URL).then(r => r.json()).then(setFiuk)
  }, [])

  // Görgetési pozícióból index számítása (195 px = 1 kártya)
  const scrollToIndex = (y) => Math.round(y / KARTYA_MAGASSAG)

  const felvesz = () => {
    const lany = lanyok[lanyIndex]
    const fiu  = fiuk[fiuIndex]
    if (!lany || !fiu) return
    const ujParok = [...parok, { lany, fiu }]
    setParok(ujParok)
    // Görgetés a végére (kis késleltetéssel, hogy az új elem már renderelve legyen)
    setTimeout(() => {
      parokScrollRef.current?.scrollToEnd({ animated: true })
    }, 100)
  }

  const torol = () => setParok([])

  return (
    <View style={styles.container}>
      {/* 2. Cím */}
      <Text style={styles.cim}>Párok</Text>

      {/* 3. Két kis lista egymás mellett */}
      <View style={styles.listaKontener}>
        {/* Lányok lista */}
        <ScrollView
          style={styles.lista}
          showsVerticalScrollIndicator={true}
          showsHorizontalScrollIndicator={false}
          snapToInterval={KARTYA_MAGASSAG}
          decelerationRate="fast"
          onScroll={e => setLanyIndex(scrollToIndex(e.nativeEvent.contentOffset.y))}
          scrollEventThrottle={16}
        >
          {lanyok.map((l, i) => (
            <Kartya key={i} szemely={l} />
          ))}
        </ScrollView>

        {/* Fiúk lista */}
        <ScrollView
          style={styles.lista}
          showsVerticalScrollIndicator={true}
          showsHorizontalScrollIndicator={false}
          snapToInterval={KARTYA_MAGASSAG}
          decelerationRate="fast"
          onScroll={e => setFiuIndex(scrollToIndex(e.nativeEvent.contentOffset.y))}
          scrollEventThrottle={16}
        >
          {fiuk.map((f, i) => (
            <Kartya key={i} szemely={f} />
          ))}
        </ScrollView>
      </View>

      {/* 5. Felvesz gomb */}
      <TouchableOpacity style={styles.gomb} onPress={felvesz}>
        <Text style={styles.gombSzoveg}>
          (#{lanyIndex}) Felvesz (#{fiuIndex})
        </Text>
      </TouchableOpacity>

      {/* 6. Párok nagy lista */}
      <ScrollView
        ref={parokScrollRef}
        style={styles.parokLista}
        showsVerticalScrollIndicator={true}
        snapToInterval={KARTYA_MAGASSAG}
        decelerationRate="fast"
        scrollEventThrottle={16}
      >
        {/* Soronként 2 kártya, space-between */}
        {Array.from({ length: Math.ceil(parok.length / 2) }, (_, sorIndex) => (
          <View key={sorIndex} style={styles.parokSor}>
            <Kartya szemely={parok[sorIndex * 2]?.lany} />
            {parok[sorIndex * 2 + 1]
              ? <Kartya szemely={parok[sorIndex * 2 + 1]?.lany} />
              : <View style={{ width: 170, height: 195 }} />
            }
          </View>
        ))}
      </ScrollView>

      {/* 7. Töröl gomb */}
      <TouchableOpacity style={styles.gomb} onPress={torol}>
        <Text style={styles.gombSzoveg}>Töröl ({parok.length} db)</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkmagenta',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 45,
    gap: 10,
  },

  // 2. Cím
  cim: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },

  // 3. Két kis lista konténer
  listaKontener: {
    flexDirection: 'row',
    gap: 10,
  },
  lista: {
    width: 170,
    height: 195,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 10,
  },

  // 5. & 7. Gomb
  gomb: {
    width: 300,
    padding: 10,
    backgroundColor: '#cc00cc',
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 10,
    alignItems: 'center',
  },
  gombSzoveg: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },

  // 6. Párok nagy lista
  parokLista: {
    width: 350,
    height: 390,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 10,
  },
  parokSor: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 350,
    height: 195,
  },
})
