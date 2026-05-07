import { View, Text, StyleSheet, Button, ImageBackground,} from 'react-native';

import { useState } from 'react';

export default function App() {
  const [agua, setAgua] = useState<number>(0);
  const [metaDiariaMl] = useState<number>(2500);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const metaAtingida = agua >= metaDiariaMl;

  function metaDiaria() {
    if (metaAtingida) {
      return "Meta diária atingida.";
    }

    return `Faltam ${metaDiariaMl - agua} ml para a meta diária.`;
  }

  function adicionarAgua() {
    setAgua(agua + 250);
  }

  function removerAgua() {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }

  return (

    <ImageBackground
      source={{
        uri: 'https://64.media.tumblr.com/9fe69c4a0e6dce6264021eb4d81076f4/tumblr_oc0iufq0sR1usogvto1_250.gif',
      }}
      resizeMode="cover"
      style={styles.background}
    >

      <View
        style={[
          styles.container,
          metaAtingida
            ? styles.successContainer
            : darkMode
            ? styles.darkContainer
            : styles.lightContainer,
        ]}
      >

        <View style={styles.card}>

          <Text
            style={[
              styles.titulo,
              metaAtingida
                ? styles.successText
                : darkMode
                ? styles.darkText
                : styles.lightText,
            ]}
          >
            Controle de Água
          </Text>

          <Text
            style={[
              styles.valor,
              darkMode ? styles.darkText : styles.lightText,
            ]}
          >
            {agua} ml
          </Text>

          <Text
            style={[
              styles.subtitulo,
              darkMode ? styles.darkText : styles.lightText,
            ]}
          >
            Meta diária: {metaDiariaMl} ml
          </Text>

          <Text
            style={[
              styles.subtitulo,
              darkMode ? styles.darkText : styles.lightText,
            ]}
          >
            {metaDiaria()}
          </Text>

          <View style={styles.buttonRow}>

            <View style={styles.buttonContainer}>
              <Button
                title="Adicionar"
                color="#d62828"
                onPress={adicionarAgua}
              />
            </View>

            <View style={styles.buttonContainer}>
              <Button
                title="Remover"
                color="#d62828"
                onPress={removerAgua}
              />
            </View>

          </View>

          <View style={styles.buttonRow}>

            <View style={styles.buttonContainer}>
              <Button
                title="Tema"
                color="#d62828"
                onPress={() => setDarkMode(!darkMode)}
              />
            </View>

            <View style={styles.buttonContainer}>
              <Button
                title="Resetar"
                color="#d62828"
                onPress={() => setAgua(0)}
              />
            </View>

          </View>

        </View>

      </View>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  background: {
    flex: 1,
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '95%',
    padding: 25,
    borderRadius: 25,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'left',
  },

  valor: {
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    gap: 10,
  },

  buttonContainer: {
    flex: 1,
    borderRadius: 15,
    overflow: 'hidden',
  },

  darkContainer: {
    backgroundColor: 'rgba(18,18,18,0.4)',
  },

  lightContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  darkText: {
    color: '#FFFFFF',
  },

  lightText: {
    color: '#FFFFFF',
  },

  successContainer: {
    backgroundColor: 'rgba(97, 202, 100, 0.54)',
  },

  successText: {
    color: '#FFFFFF',
  },

});