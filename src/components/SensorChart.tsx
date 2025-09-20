import { View, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";

const SensorChart = () => {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [{ data: [20, 45, 28, 80, 99] }],
  };

  return (
    <View>
      <LineChart
        data={data}
        width={Dimensions.get("window").width - 40}
        height={220}
        yAxisLabel=""
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
          style: { borderRadius: 16 },
        }}
        style={{ marginVertical: 8, borderRadius: 16 }}
      />
    </View>
  );
};

export default SensorChart;