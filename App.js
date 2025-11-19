import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Dimensions, ScrollView } from 'react-native';
import firebase from './Database/Firebase';
import { LineChart } from 'react-native-chart-kit';

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const database = firebase.database();
    const reference = database.ref('/Raiz/temperatura');

    const onDataChange = snapshot => {
      const dataArray = [];
      snapshot.forEach(childSnapshot => {
        const key = childSnapshot.key;
        const value = childSnapshot.val();
        dataArray.push({
          key: key,
          value: value,
        });
      });
      setData(dataArray);
      setLoading(false);
    };

    reference.on('value', onDataChange);

    // Cleanup subscription on unmount
    return () => reference.off('value', onDataChange);
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Preparar los datos para el gráfico
  //const labels = data.map(item => item.key);
  const values = data.map(item => item.value);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.chartTitle}>Gráfica de Temperatura</Text>
      <LineChart
        data={{
          labels:["Fecha y hora de inicio","Miercoles 10:35 pm"],
          datasets: [
            {
              data: values,
            },
          ],
        }}
        width={Dimensions.get('window').width - 32} // Ancho de la gráfica
        height={220}
        chartConfig={{
          backgroundColor: '#e26a00',
          backgroundGradientFrom: '#fb8c00',
          backgroundGradientTo: '#ffa726',
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: '#ffa726',
          },
        }}
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  chartTitle: {
    fontSize: 20,
    textAlign: 'center',
    marginVertical: 20,
  },
});

export default App;


//Grafica que muestra con datos ingresado por nosotros 

// import React from 'react';
// import { View, Dimensions } from 'react-native';
// import { LineChart } from 'react-native-chart-kit';

// const App = () => {
//     // Datos del array
//     const data = [22, 22, 22, 22, 22, 22, 22]; //Cambio los grados 
  
//     return (
//       <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
//         <LineChart
//           data={{
//             labels: ["Lun", "Mar", "Miér", "Jue", "Vie", "Sáb", "Dom"],
//             datasets: [
//               {
//                 data: data
//               }
//             ]
//           }}
//           width={Dimensions.get('window').width - 16} // from react-native
//           height={400}
//           yAxisLabel=""
//           yAxisSuffix="°"
//           yAxisInterval={1} // optional, defaults to 1
//           chartConfig={{
//             backgroundColor: "#e23a00",
//             backgroundGradientFrom: "#0B365B",
//             backgroundGradientTo: "#88FAB", //Cambia el fondo de color 
//             decimalPlaces: 2, // optional, defaults to 2dp
//             color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
//             labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
//             style: {
//               borderRadius: 16
//             },
//             propsForDots: {
//               r: "6",
//               strokeWidth: "4",
//               stroke: "#CA3C2D"
//             }
//           }}
//           bezier
//           style={{
//             marginVertical: 8,
//             borderRadius: 16
//           }}
//         />
//       </View>
//     );
//   };

// export default App