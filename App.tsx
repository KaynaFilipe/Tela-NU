import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        {/* Logo */}
        <View style={styles.containerLogo}>
          <Image
            style={styles.logo}
            source={require('./assets/nubank-logo-branco.png')}
          />
        </View>

        {/* Saudação */}
        <Text style={styles.greeting}>Olá, Felipe Melo</Text>

        {/* Campo de busca */}
        <TextInput
          placeholder="Procurar..."
          placeholderTextColor="#aaa"
          style={styles.search}
        />

        {/* Cartão de crédito */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Cartão de crédito</Text>
          <Text style={styles.cardSubtitle}>Fatura</Text>

          <View style={styles.valueRow}>
            <Text style={styles.valueBlue}>R$ 1.500,00</Text>
            <View style={styles.line} />
          </View>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Pagar fatura</Text>
          </TouchableOpacity>
        </View>

        {/* Conta */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Conta</Text>
          <Text style={styles.cardSubtitle}>Saldo disponível</Text>

          <Text style={styles.value}>R$ 300,00</Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Transferir</Text>
          </TouchableOpacity>
        </View>

        {/* Botão inferior */}
        <TouchableOpacity style={styles.bottomButton}>
          <Text style={styles.bottomButtonText}>Meus cartões</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8B03BB',
  },

  content: {
    padding: 30,
  },

  // Container da logo
  containerLogo: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  // Logo
  logo: {
    width: 170,
    height: 60,
    resizeMode: "contain",
  },

  greeting: {
    color: "white",
    fontSize: 16,
    marginBottom: 15,
  },

  search: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 10,
    padding: 12,
    color: "white",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },

  cardSubtitle: {
    color: "#666",
    marginTop: 4,
    marginBottom: 10,
  },

  valueRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  value: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#000",
  },

  valueBlue: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0099CC",
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#ccc",
    marginLeft: 10,
  },

  button: {
    borderWidth: 1,
    borderColor: "#8B03BB",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: "flex-start",
  },

  buttonText: {
    fontSize: 14,
      color: "#8B03BB",
  },

  bottomButton: {
    backgroundColor: "#0099CC",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
  },

  bottomButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});