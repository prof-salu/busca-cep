import { StyleSheet, Text, View, Button, 
         TextInput, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import axios from 'axios';

export default function App() {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [carregando, setCarregando] = useState(false);

  async function buscaCEP(){
    if(cep.trim() === '' || cep.length < 8){
      return;
    }

    setEndereco(null);
    setCarregando(true);

    try{
      //Fazendo uma requisição ao site do viacep
      //const request = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const response = axios.get(`https://viacep.com.br/ws/${cep}/json/`);
      //Manipulando a resposta do site viacep
      //const response = await request.json();

      if(response.erro){
        alert('CEP não encontrado');
      }else{
        setEndereco(response);
        console.log(endereco);
      }
    }catch(error){
      console.error("Ocorreu um erro ao buscar o cep: ", error);
    }finally{
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Busca CEP</Text>

      <TextInput 
        style={styles.cep} 
        placeholder='Informe o CEP'
        value={cep}
        onChangeText={setCep}
        maxLength={8}
        keyboardType='numeric'/>

      <Button title='Buscar' onPress={buscaCEP}/>

      {carregando && <ActivityIndicator size={'large'} color={'red'}/>}

      {endereco && (
        <View>
          <Text>CEP: {endereco.cep}</Text>
          <Text>Logradouro: {endereco.logradouro}</Text>
          <Text>Bairro: {endereco.bairro}</Text>
          <Text>Cidade: {endereco.localidade}</Text>
          <Text>Estado: {endereco.estado}</Text>          
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#fff', alignItems: 'center', 
    justifyContent: 'center',
  }, titulo: {
    fontSize: 24, fontWeight: 'bold', textAlign: 'center'
  }, cep: {
    borderWidth: 1, padding: 10, marginVertical: 10, width: 200
  }
});
