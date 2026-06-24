import React, { useEffect, useRef } from "react"
import {
  Text,
  View,
  Image,
  ImageBackground,
  Dimensions,
  StyleSheet,
  Animated,
  StatusBar,
} from "react-native"
import Svg, { Path } from "react-native-svg"

const { width, height } = Dimensions.get("window")

// ─── Main SplashScreen ────────────────────────────────────────────
export default function SplashScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(30)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])


  return (
    <View style={styles.root}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* ── 1. Background image ── */}
      <ImageBackground
        source={require("../../../assets/images/background.png")} // 👈 thay tên file của bạn
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />

      {/* ── 2. Overlay tối để chữ dễ đọc ── */}
      <View style={styles.overlay} />

      {/* ── 3. Logo + tagline ── */}
      <Animated.View
        style={[
          styles.headerBlock,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <View style={styles.logoRow}>
          <Text style={styles.logoText}>Reelio</Text>
        </View>

        <Text style={styles.tagline}>
          More than photos.{"\n"}Relive every moment.
        </Text>
      </Animated.View>
    </View>
  )
}

// ─── Styles ──────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#05001A",
  },

  // Overlay tối nhẹ giúp chữ nổi trên background ảnh
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(8, 0, 30, 0.45)",
  },

  // ── Header ──
  headerBlock: {
    position: "absolute",
    top: height * 0.25,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  logoText: {
    fontSize: 80,
    fontFamily: "Fraunces_800ExtraBold_Italic",
    color: "#EAD3FF",
    letterSpacing: -2,
  },
  tagline: {
    marginTop: 14,
    fontFamily: "Fraunces_500Medium",
    fontSize: 20,
    color: "#C4BADF",
    lineHeight: 28,
    textAlign: "center",
    letterSpacing: 0.2,
  },
})