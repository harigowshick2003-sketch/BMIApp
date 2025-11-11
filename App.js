// App.js
import { useState } from "react";
import {
  Alert,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [weight, setWeight] = useState(""); // in kg
  const [heightCm, setHeightCm] = useState(""); // in cm
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const validateInputs = () => {
    if (!weight || !heightCm) {
      Alert.alert("Input required", "Please enter both weight and height.");
      return false;
    }
    const w = parseFloat(weight);
    const h = parseFloat(heightCm);
    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      Alert.alert("Invalid values", "Enter positive numeric values.");
      return false;
    }
    return true;
  };

  const calculateBMI = () => {
    if (!validateInputs()) return;
    Keyboard.dismiss();
    const w = parseFloat(weight);
    const hMeters = parseFloat(heightCm) / 100; // cm -> m
    const bmiValue = w / (hMeters * hMeters);
    const rounded = Math.round(bmiValue * 100) / 100; // 2 decimal
    setBmi(rounded);
    setCategory(getBMICategory(rounded));
  };

  const getBMICategory = (v) => {
    if (v < 18.5) return "Underweight";
    if (v >= 18.5 && v < 25) return "Normal weight";
    if (v >= 25 && v < 30) return "Overweight";
    return "Obese";
  };

  const resetAll = () => {
    setWeight("");
    setHeightCm("");
    setBmi(null);
    setCategory("");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>BMI Calculator</Text>

        <TextInput
          style={styles.input}
          placeholder="Weight (kg)"
          keyboardType="decimal-pad"
          value={weight}
          onChangeText={(t) => setWeight(t.replace(",", "."))}
          returnKeyType="done"
        />

        <TextInput
          style={styles.input}
          placeholder="Height (cm)"
          keyboardType="decimal-pad"
          value={heightCm}
          onChangeText={(t) => setHeightCm(t.replace(",", "."))}
          returnKeyType="done"
        />

        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={calculateBMI}>
            <Text style={styles.buttonText}>Calculate</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.resetButton]}
            onPress={resetAll}
          >
            <Text style={[styles.buttonText, styles.resetText]}>Reset</Text>
          </TouchableOpacity>
        </View>

        {bmi !== null && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>Your BMI: {bmi}</Text>
            <Text style={styles.categoryText}>Category: {category}</Text>
            <Text style={styles.note}>
              BMI categories (WHO): &lt;18.5 Under, 18.5–24.9 Normal, 25–29.9
              Overweight, 30+ Obese
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f8ff" },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-start",
    marginTop: 40,
  },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 24, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#bbb",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  button: {
    flex: 1,
    backgroundColor: "#007bff",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginRight: 8,
  },
  resetButton: { backgroundColor: "#e9e9e9", marginRight: 0, marginLeft: 8 },
  buttonText: { color: "#fff", fontWeight: "600" },
  resetText: { color: "#333", fontWeight: "600" },
  resultBox: {
    marginTop: 28,
    padding: 16,
    borderRadius: 8,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  resultText: { fontSize: 20, fontWeight: "700", marginBottom: 6 },
  categoryText: { fontSize: 18, marginBottom: 6 },
  note: { fontSize: 12, color: "#555" },
});
