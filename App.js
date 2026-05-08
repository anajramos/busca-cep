import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  AcitivityIndicador,
  StyleSheet,
  Alert,
} from "react-native";

export default function App() {
  const [cep, setCep] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function buscarCep() {
    if (cep.length !== 8) {
      Alert.alert("CEP inválido', 'Digite exatamente 8 dígitos");
      return;
    }

    setEndereco(null);
    setLoading(true);

    try {
      const responsta = await fetch((`https://viacep.com.br/ws/${cep}/json/`));
      const dados = await responsta.json();

      if (dados.erro) {
        Alert.alert("CEP nao encontrado");
        return;
      }
      setEndereco(dados);
    } catch (error) {
      Alert.alert("Errro", 'Não foi possivel conectar. VERIFIQUE SuA INTERNET ');

      return (
        <View style={styles.container}>'
        <Text style={styles.titulo}> busca cep </Text>

        <TextInput
          style={styles.input}
          placeholder="Digite seu CEP"
          value={cep}
          onChangeText={(valor) => setCep(valor)}
        />

        <TouchableOpacity style={styles.button} onPress={buscarCep}>
          <Text style={styles.buttonText}> Buscar </Text>
        </TouchableOpacity>

        {loading && <AcitivityIndicador size="large" color="#1565C0" style={marginTop: 24} />}

        {Endereco && (
          <View style={styles.resultado}>
            <Text style={styles.item}> Cep: {Endereco.cep} </Text>
            <Text style={styles.item}> Rua: {Endereco.logradouro} </Text>
            <Text style={styles.item}> Bairro: {Endereco.bairro} </Text>
            <Text style={styles.item}> Cidade: {Endereco.localidade} </Text>
            <Text style={styles.item}> Estado: {Endereco.uf} </Text>
          </View>
        )}
      </View>
      );
    }
          
          <TouchableOpacity style={styles.button} onPress={buscarCep}>
          <Text style={styles.buttonText}> Buscar </Text>
          </TouchableOpacity>

          {loading && <AcitivityIndicador size="large" color="#1565C0" style={marginTop: 24} />}

          {Endereco && (
            <View style={styles.resultado}>
              <Text style={styles.item}> Cep: {Endereco.cep} </Text>
              <Text style={styles.item}> Rua: {Endereco.logradouro} </Text>
              <Text style={styles.item}> Bairro: {Endereco.bairro} </Text>
              <Text style={styles.item}> Cidade: {Endereco.localidade} </Text>
              <Text style={styles.item}> Estado: {Endereco.uf} </Text>
              </View>
          )}
          </View>

      );
    }

    const styles = StyleSheet.create({
      container: {
        flex: 1,
        paddingg: "24",
        paddingTop: "80",
        backgroundColor: "#F5FCFF",
      },

      titulo: {
        fontSize: 28, 
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 32,
        color: "#1565C0",
      },
      input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        fontSize: 18,
        backgroundColor: "#fff",
        marginBottom: 12,
      },

      button: {
        backgroundColor: "#1565C0",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
      },
      buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
      },
      resultado: {
        marginTop: 32,
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: "#1565C0",
        gap: 8,
      },
      item: {
        fontSize: 16,
        color: "#333",
      },
    });
    //


