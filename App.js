import React, { useState } from "react";
import { StyleSheet, Text, View, Button, TextInput, SafeAreaView, ScrollView } from "react-native";

// ============ CLICK COUNTER COMPONENT ============
function ClickCounter() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");

  const incrementCounter = () => setCount(count + 1);
  const decrementCounter = () => setCount(count - 1);
  const resetCounter = () => setCount(0);
  const setCustomValue = () => {
    const newValue = parseInt(inputValue);
    if (!isNaN(newValue)) {
      setCount(newValue);
      setInputValue("");
    }
  };

  return (
      <View style={styles.section}>
        <Text style={styles.title}>Button Clicks</Text>

        <Button title="decrement" onPress={decrementCounter} />

        <Text style={styles.output}>the counter value is: {count}</Text>

        <Button title="increment" onPress={incrementCounter} />

        <View style={styles.spacer} />
        <Button title="reset" onPress={resetCounter} />

        <View style={styles.spacer} />
        <TextInput
            style={styles.input}
            value={inputValue}
            onChangeText={setInputValue}
            placeholder="Enter new value"
            keyboardType="numeric"
        />
        <Button title="Set Value" onPress={setCustomValue} />
      </View>
  );
}

// ============ BMI CALCULATOR COMPONENT ============
function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height) / 100; // cm to m

    if (weightNum > 0 && heightNum > 0) {
      const bmiValue = weightNum / (heightNum * heightNum);
      setBmi(bmiValue.toFixed(1));

      // Determine health status
      if (bmiValue < 18.5) {
        setStatus("Untergewicht");
      } else if (bmiValue < 25) {
        setStatus("Normalgewicht");
      } else if (bmiValue < 30) {
        setStatus("Übergewicht");
      } else {
        setStatus("Adipositas");
      }
    }
  };

  return (
      <View style={styles.section}>
        <Text style={styles.title}>Bodymass Index</Text>

        <View style={styles.row}>
          <Text style={styles.label}>weight (kg):</Text>
          <TextInput
              style={styles.input}
              value={weight}
              onChangeText={setWeight}
              keyboardType="numeric"
              placeholder="z.B. 70"
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>height (cm):</Text>
          <TextInput
              style={styles.input}
              value={height}
              onChangeText={setHeight}
              keyboardType="numeric"
              placeholder="z.B. 175"
          />
        </View>

        <Button title="calculate" onPress={calculateBMI} />

        {bmi && (
            <>
              <Text style={styles.output}>the Bodymass index is: {bmi}</Text>
              <Text style={styles.status}>Status: {status}</Text>
            </>
        )}
      </View>
  );
}

// ============ MAIN APP ============
export default function App() {
  return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <ClickCounter />
          <BMICalculator />
        </ScrollView>
      </SafeAreaView>
  );
}

// ============ STYLES ============
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  output: {
    fontSize: 16,
    marginVertical: 15,
  },
  status: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#007AFF",
    marginTop: 5,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  label: {
    width: 100,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    flex: 1,
    marginVertical: 5,
  },
  spacer: {
    height: 10,
  },
});